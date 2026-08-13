from __future__ import annotations

from datetime import datetime, timezone

from fastapi import APIRouter, Depends, HTTPException, Request
from pydantic import BaseModel
from sqlalchemy import select
from sqlalchemy.ext.asyncio import AsyncSession

from app.auth import audit
from app.auth.emails import send_mail
from app.auth.mfa import encrypt_totp, new_recovery_codes, new_totp_secret, recovery_matches, totp_uri, verify_totp
from app.auth.sessions import recently_reauthed, revoke_all_sessions, revoke_session
from app.database import get_db
from app.models import User, UserSession
from app.models.auth import MFAFactor, RecoveryCode
from app.services.auth import get_current_user

router = APIRouter(prefix="/auth", tags=["security"])


class SessionOut(BaseModel):
    id: str
    current: bool
    created_at: str | None
    last_used_at: str | None
    user_agent: str | None
    ip_hint: str | None


def _hint(ip: str | None) -> str | None:
    if not ip:
        return None
    if "." in ip:
        parts = ip.split(".")
        return ".".join(parts[:2] + ["•", "•"])
    return ip[:8] + "…"


def _iso(value) -> str | None:
    if not value:
        return None
    return value.isoformat()


@router.get("/sessions")
async def list_sessions(request: Request, user: User = Depends(get_current_user), db: AsyncSession = Depends(get_db)):
    current = getattr(request.state, "auth_session", None)
    rows = (
        await db.scalars(
            select(UserSession)
            .where(UserSession.user_id == user.id, UserSession.revoked_at.is_(None))
            .order_by(UserSession.last_used_at.desc().nullslast(), UserSession.created_at.desc())
        )
    ).all()
    return [
        SessionOut(
            id=str(row.id),
            current=bool(current and row.id == current.id),
            created_at=_iso(row.created_at),
            last_used_at=_iso(row.last_used_at),
            user_agent=row.user_agent,
            ip_hint=_hint(row.ip_address),
        )
        for row in rows
    ]


@router.post("/sessions/{session_id}/revoke")
async def revoke_one(session_id: str, request: Request, user: User = Depends(get_current_user), db: AsyncSession = Depends(get_db)):
    session = getattr(request.state, "auth_session", None)
    if not recently_reauthed(session):
        raise HTTPException(403, "Re-authenticate to continue.")
    row = await db.get(UserSession, session_id)
    if not row or row.user_id != user.id:
        raise HTTPException(404, "Session not found")
    await revoke_session(db, row)
    await audit.record(db, "SESSION_REVOKED", user_id=user.id, request=request)
    await db.commit()
    return {"ok": True}


@router.post("/sessions/revoke-others")
async def revoke_others(request: Request, user: User = Depends(get_current_user), db: AsyncSession = Depends(get_db)):
    session = getattr(request.state, "auth_session", None)
    if not recently_reauthed(session):
        raise HTTPException(403, "Re-authenticate to continue.")
    await revoke_all_sessions(db, user.id, except_id=session.id if session else None)
    await audit.record(db, "SESSION_REVOKED", user_id=user.id, result="others", request=request)
    await db.commit()
    return {"ok": True}


@router.post("/sessions/revoke-all")
async def revoke_everywhere(request: Request, user: User = Depends(get_current_user), db: AsyncSession = Depends(get_db)):
    session = getattr(request.state, "auth_session", None)
    if not recently_reauthed(session):
        raise HTTPException(403, "Re-authenticate to continue.")
    await revoke_all_sessions(db, user.id)
    await audit.record(db, "SESSION_REVOKED", user_id=user.id, result="all", request=request)
    await db.commit()
    return {"ok": True}


@router.post("/mfa/start")
async def mfa_start(request: Request, user: User = Depends(get_current_user), db: AsyncSession = Depends(get_db)):
    session = getattr(request.state, "auth_session", None)
    if not recently_reauthed(session):
        raise HTTPException(403, "Re-authenticate to continue.")
    secret = new_totp_secret()
    existing = await db.scalar(
        select(MFAFactor).where(MFAFactor.user_id == user.id, MFAFactor.disabled_at.is_(None), MFAFactor.verified_at.is_(None))
    )
    if existing:
        await db.delete(existing)
        await db.flush()
    factor = MFAFactor(user_id=user.id, type="totp", secret_encrypted=encrypt_totp(secret))
    db.add(factor)
    await db.commit()
    return {"otpauth_url": totp_uri(secret, user.email), "secret": secret}


class MFAConfirm(BaseModel):
    code: str


@router.post("/mfa/confirm")
async def mfa_confirm(body: MFAConfirm, request: Request, user: User = Depends(get_current_user), db: AsyncSession = Depends(get_db)):
    factor = await db.scalar(
        select(MFAFactor).where(
            MFAFactor.user_id == user.id,
            MFAFactor.disabled_at.is_(None),
            MFAFactor.verified_at.is_(None),
        )
    )
    if not factor or not verify_totp(factor.secret_encrypted, body.code):
        raise HTTPException(400, "That code was not accepted.")
    factor.verified_at = datetime.now(timezone.utc)
    factor.last_used_at = factor.verified_at
    old = (await db.scalars(select(RecoveryCode).where(RecoveryCode.user_id == user.id))).all()
    for row in old:
        await db.delete(row)
    pairs = new_recovery_codes()
    for raw, hashed in pairs:
        db.add(RecoveryCode(user_id=user.id, code_hash=hashed))
    send_mail(user.email, "mfa_enabled")
    await audit.record(db, "MFA_ENABLED", user_id=user.id, request=request)
    await db.commit()
    return {"ok": True, "recovery_codes": [raw for raw, _ in pairs]}


@router.post("/mfa/disable")
async def mfa_disable(body: MFAConfirm, request: Request, user: User = Depends(get_current_user), db: AsyncSession = Depends(get_db)):
    session = getattr(request.state, "auth_session", None)
    if not recently_reauthed(session):
        raise HTTPException(403, "Re-authenticate to continue.")
    factor = await db.scalar(
        select(MFAFactor).where(
            MFAFactor.user_id == user.id,
            MFAFactor.verified_at.is_not(None),
            MFAFactor.disabled_at.is_(None),
        )
    )
    codes = (await db.scalars(select(RecoveryCode).where(RecoveryCode.user_id == user.id, RecoveryCode.used_at.is_(None)))).all()
    ok = bool(factor and verify_totp(factor.secret_encrypted, body.code))
    if not ok:
        ok = any(recovery_matches(body.code, row.code_hash) for row in codes)
    if not factor or not ok:
        raise HTTPException(400, "That code was not accepted.")
    factor.disabled_at = datetime.now(timezone.utc)
    send_mail(user.email, "mfa_disabled")
    await audit.record(db, "MFA_DISABLED", user_id=user.id, request=request)
    await db.commit()
    return {"ok": True}
