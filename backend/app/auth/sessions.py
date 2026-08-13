from __future__ import annotations

from datetime import datetime, timedelta, timezone
from uuid import UUID

from fastapi import Request, Response
from sqlalchemy import select, update
from sqlalchemy.ext.asyncio import AsyncSession

from app.auth.audit import client_meta
from app.auth.tokens import hash_token, new_token
from app.config import get_settings
from app.models import UserSession

COOKIE_NAME = "mind_session"


def set_session_cookie(response: Response, token: str) -> None:
    settings = get_settings()
    response.set_cookie(
        COOKIE_NAME,
        token,
        httponly=True,
        secure=settings.cookie_secure or settings.app_env == "production",
        samesite=settings.cookie_samesite,  # type: ignore[arg-type]
        max_age=settings.session_days * 86400,
        path="/",
    )


def clear_session_cookie(response: Response) -> None:
    response.delete_cookie(COOKIE_NAME, path="/")


async def create_session(
    db: AsyncSession,
    user_id: UUID,
    request: Request | None = None,
    *,
    reauthenticated: bool = True,
) -> str:
    settings = get_settings()
    raw = new_token()
    now = datetime.now(timezone.utc)
    ip, agent = client_meta(request)
    session = UserSession(
        user_id=user_id,
        token_hash=hash_token(raw),
        created_at=now,
        last_used_at=now,
        expires_at=now + timedelta(days=settings.session_days),
        reauth_at=now if reauthenticated else None,
        ip_address=ip,
        user_agent=agent,
    )
    db.add(session)
    await db.flush()
    return raw


async def get_session(db: AsyncSession, token: str) -> UserSession | None:
    if not token:
        return None
    row = await db.scalar(select(UserSession).where(UserSession.token_hash == hash_token(token)))
    if not row or row.revoked_at:
        return None
    now = datetime.now(timezone.utc)
    expires = row.expires_at
    if expires.tzinfo is None:
        expires = expires.replace(tzinfo=timezone.utc)
    if expires < now:
        return None
    row.last_used_at = now
    return row


async def revoke_session(db: AsyncSession, session: UserSession) -> None:
    session.revoked_at = datetime.now(timezone.utc)


async def revoke_all_sessions(db: AsyncSession, user_id: UUID, *, except_id: UUID | None = None) -> None:
    now = datetime.now(timezone.utc)
    stmt = update(UserSession).where(
        UserSession.user_id == user_id,
        UserSession.revoked_at.is_(None),
    )
    if except_id:
        stmt = stmt.where(UserSession.id != except_id)
    await db.execute(stmt.values(revoked_at=now))


def recently_reauthed(session: UserSession | None) -> bool:
    if not session or not session.reauth_at:
        return False
    stamp = session.reauth_at
    if stamp.tzinfo is None:
        stamp = stamp.replace(tzinfo=timezone.utc)
    minutes = get_settings().reauth_minutes
    return datetime.now(timezone.utc) - stamp <= timedelta(minutes=minutes)
