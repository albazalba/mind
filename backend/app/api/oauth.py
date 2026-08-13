from __future__ import annotations

import base64
import hashlib
from datetime import datetime, timezone

from fastapi import APIRouter, HTTPException, Request, Response
from fastapi.responses import RedirectResponse
from sqlalchemy import select
from sqlalchemy.ext.asyncio import AsyncSession

from app.auth import audit
from app.auth.oauth import PROVIDERS, remember_state, take_state
from app.auth.sessions import create_session, set_session_cookie
from app.auth.tokens import new_token
from app.config import get_settings
from app.database import SessionLocal
from app.models import ConsentRecord, User
from app.models.auth import OAuthAccount

router = APIRouter(prefix="/auth/oauth", tags=["oauth"])


def _challenge(verifier: str) -> str:
    digest = hashlib.sha256(verifier.encode("ascii")).digest()
    return base64.urlsafe_b64encode(digest).rstrip(b"=").decode("ascii")


def _redirect(path: str) -> str:
    return get_settings().frontend_origin.rstrip("/") + path


@router.get("/{provider}/start")
async def start(provider: str, request: Request):
    impl = PROVIDERS.get(provider)
    if not impl or not impl.configured():
        raise HTTPException(404, "This sign-in method is not configured.")
    verifier = new_token(48)
    state = remember_state(provider, verifier)
    redirect_uri = str(request.base_url).rstrip("/") + f"/api/auth/oauth/{provider}/callback"
    url = impl.authorize_url(redirect_uri, state, _challenge(verifier))
    return RedirectResponse(url)


@router.get("/{provider}/callback")
async def callback(provider: str, request: Request, code: str | None = None, state: str | None = None, error: str | None = None):
    if error or not code or not state:
        return RedirectResponse(_redirect("/login?error=oauth"))
    impl = PROVIDERS.get(provider)
    if not impl:
        return RedirectResponse(_redirect("/login?error=oauth"))
    verifier = take_state(state, provider)
    if not verifier:
        return RedirectResponse(_redirect("/login?error=oauth"))
    redirect_uri = str(request.base_url).rstrip("/") + f"/api/auth/oauth/{provider}/callback"
    try:
        identity = await impl.exchange(code, redirect_uri, verifier)
    except Exception:
        return RedirectResponse(_redirect("/login?error=oauth"))

    async with SessionLocal() as db:
        account = await db.scalar(
            select(OAuthAccount).where(
                OAuthAccount.provider == identity.provider,
                OAuthAccount.provider_subject == identity.subject,
            )
        )
        user: User | None = None
        if account:
            user = await db.get(User, account.user_id)
        elif identity.email and identity.email_verified:
            existing = await db.scalar(select(User).where(User.email == identity.email, User.deleted_at.is_(None)))
            if existing and existing.password_hash:
                await audit.record(db, "OAUTH_LINK_BLOCKED", user_id=existing.id, result="needs_login", request=request)
                await db.commit()
                return RedirectResponse(_redirect("/login?error=oauth-link"))
            user = existing
        if user and user.deleted_at:
            user = None
        if not user:
            email = identity.email or f"{identity.provider}-{identity.subject[:12]}@oauth.invalid"
            user = User(
                email=email,
                password_hash="",
                display_name=(identity.name or email.split("@")[0])[:120],
                status="active" if identity.email_verified else "pending_verification",
                email_verified_at=datetime.now(timezone.utc) if identity.email_verified else None,
            )
            db.add(user)
            await db.flush()
            db.add(ConsentRecord(user_id=user.id, policy_version="2026-08-11"))
        if not account:
            db.add(
                OAuthAccount(
                    user_id=user.id,
                    provider=identity.provider,
                    provider_subject=identity.subject,
                    email=identity.email,
                    email_verified=identity.email_verified,
                )
            )
        token = await create_session(db, user.id, request, reauthenticated=True)
        user.last_login_at = datetime.now(timezone.utc)
        await audit.record(db, "OAUTH_LOGIN", user_id=user.id, request=request)
        await db.commit()

    response = RedirectResponse(_redirect("/app"))
    set_session_cookie(response, token)
    return response
