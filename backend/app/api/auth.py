from __future__ import annotations

from datetime import datetime, timedelta, timezone
from uuid import UUID

from fastapi import APIRouter, Depends, HTTPException, Request, Response
from pydantic import BaseModel, EmailStr, Field
from sqlalchemy import select
from sqlalchemy.ext.asyncio import AsyncSession

from app.auth import audit
from app.auth.emails import recent_outbox, send_mail
from app.auth.passwords import passwords
from app.auth.rate_limit import allow
from app.auth.sessions import (
    clear_session_cookie,
    create_session,
    get_session,
    recently_reauthed,
    revoke_all_sessions,
    revoke_session,
    set_session_cookie,
)
from app.auth.tokens import hash_token, new_token
from app.config import get_settings
from app.database import get_db
from app.models import AuthToken, ConsentRecord, User
from app.models.auth import MFAFactor
from app.services.auth import get_current_user, verify_password

router = APIRouter(prefix="/auth", tags=["auth"])

GENERIC_AUTH = "Invalid email or password."
GENERIC_RESET = "If an account exists for this email, we sent instructions."
GENERIC_REGISTER = "If this email can be used, we sent a verification link."
_DUMMY_HASH: str | None = None


class RegisterIn(BaseModel):
    email: EmailStr
    password: str
    display_name: str = Field(default="", max_length=120)
    confirm_password: str | None = None


class LoginIn(BaseModel):
    email: EmailStr
    password: str
    otp: str | None = None


class EmailIn(BaseModel):
    email: EmailStr


class TokenIn(BaseModel):
    token: str


class ResetIn(BaseModel):
    token: str
    password: str


class PasswordIn(BaseModel):
    current_password: str
    new_password: str


class ReauthIn(BaseModel):
    password: str
    otp: str | None = None


class EmailChangeIn(BaseModel):
    password: str
    new_email: EmailStr


class UserOut(BaseModel):
    id: str
    email: str
    display_name: str
    role: str
    status: str = "active"
    email_verified: bool = False
    mfa_enabled: bool = False


def to_out(user: User, mfa_enabled: bool = False) -> UserOut:
    return UserOut(
        id=str(user.id),
        email=user.email,
        display_name=user.display_name,
        role=user.role,
        status=user.status,
        email_verified=bool(user.email_verified_at),
        mfa_enabled=mfa_enabled,
    )


def normalize_email(email: str) -> str:
    return email.strip().lower()


def _dummy_hash() -> str:
    global _DUMMY_HASH
    if _DUMMY_HASH is None:
        _DUMMY_HASH = passwords.hash_password("timing-dummy-not-a-real-password")
    return _DUMMY_HASH


def _limit(request: Request, action: str, limit: int, window: int) -> None:
    ip = (request.client.host if request.client else "unknown")
    if not allow(f"auth:{action}:{ip}", limit, window):
        raise HTTPException(429, "Too many attempts. Wait a few minutes.")


def _link(path: str, token: str) -> str:
    origin = get_settings().frontend_origin.rstrip("/")
    return f"{origin}{path}?token={token}"


async def _issue_token(db: AsyncSession, user_id: UUID, purpose: str, hours: float, extra: str | None = None) -> str:
    raw = new_token()
    db.add(
        AuthToken(
            user_id=user_id,
            purpose=purpose,
            token_hash=hash_token(raw),
            extra=extra,
            expires_at=datetime.now(timezone.utc) + timedelta(hours=hours),
        )
    )
    return raw


async def _consume_token(db: AsyncSession, raw: str, purpose: str) -> AuthToken:
    row = await db.scalar(select(AuthToken).where(AuthToken.token_hash == hash_token(raw), AuthToken.purpose == purpose))
    now = datetime.now(timezone.utc)
    if not row or row.used_at:
        raise HTTPException(400, "This link is invalid or has already been used.")
    expires = row.expires_at if row.expires_at.tzinfo else row.expires_at.replace(tzinfo=timezone.utc)
    if expires < now:
        raise HTTPException(400, "This link has expired.")
    row.used_at = now
    return row


async def _mfa_on(db: AsyncSession, user_id: UUID) -> bool:
    row = await db.scalar(
        select(MFAFactor).where(
            MFAFactor.user_id == user_id,
            MFAFactor.verified_at.is_not(None),
            MFAFactor.disabled_at.is_(None),
        )
    )
    return row is not None


async def _establish(response: Response, db: AsyncSession, user: User, request: Request) -> None:
    token = await create_session(db, user.id, request, reauthenticated=True)
    user.last_login_at = datetime.now(timezone.utc)
    set_session_cookie(response, token)


@router.post("/register")
async def register(body: RegisterIn, request: Request, response: Response, db: AsyncSession = Depends(get_db)):
    _limit(request, "register", 5, 3600)
    if body.confirm_password is not None and body.confirm_password != body.password:
        raise HTTPException(400, "Passwords do not match.")
    problem = passwords.validate_password(body.password)
    if problem:
        raise HTTPException(400, problem)
    email = normalize_email(body.email)
    existing = await db.scalar(select(User).where(User.email == email, User.deleted_at.is_(None)))
    if existing:
        send_mail(email, "already_registered")
        await audit.record(db, "REGISTER_ATTEMPT", user_id=existing.id, result="exists", request=request)
        await db.commit()
        return {"ok": True, "message": GENERIC_REGISTER}
    settings = get_settings()
    role = "admin" if settings.admin_email and email == settings.admin_email.lower() else "user"
    if await db.scalar(select(User.id).limit(1)) is None:
        role = "admin"
    now = datetime.now(timezone.utc)
    user = User(
        email=email,
        password_hash=passwords.hash_password(body.password),
        display_name=(body.display_name or email.split("@")[0])[:120],
        role=role,
        status="pending_verification",
        password_changed_at=now,
        updated_at=now,
    )
    db.add(user)
    await db.flush()
    db.add(ConsentRecord(user_id=user.id, policy_version="2026-08-11"))
    raw = await _issue_token(db, user.id, "verify_email", 24)
    send_mail(email, "verify", link=_link("/verify-email", raw))
    await _establish(response, db, user, request)
    await audit.record(db, "REGISTER", user_id=user.id, request=request)
    await db.commit()
    return {"ok": True, "message": GENERIC_REGISTER}


@router.post("/login")
async def login(body: LoginIn, request: Request, response: Response, db: AsyncSession = Depends(get_db)):
    _limit(request, "login", 8, 900)
    email = normalize_email(body.email)
    user = await db.scalar(select(User).where(User.email == email, User.deleted_at.is_(None)))
    hashed = user.password_hash if user and user.password_hash else _dummy_hash()
    valid = passwords.verify_password(body.password, hashed)
    if not user or not valid:
        if user:
            await audit.record(db, "LOGIN_FAILED", user_id=user.id, result="denied", request=request)
            await db.commit()
        else:
            passwords.verify_password(body.password, _dummy_hash())
        raise HTTPException(401, GENERIC_AUTH)
    if user.status in {"suspended", "deactivated"}:
        await audit.record(db, "LOGIN_FAILED", user_id=user.id, result=user.status, request=request)
        await db.commit()
        raise HTTPException(403, "This account cannot sign in.")
    if passwords.needs_rehash(user.password_hash):
        user.password_hash = passwords.hash_password(body.password)
    if await _mfa_on(db, user.id):
        if not body.otp:
            challenge = await _issue_token(db, user.id, "mfa_login", 0.15)
            await audit.record(db, "LOGIN_MFA_CHALLENGE", user_id=user.id, request=request)
            await db.commit()
            return {"mfa_required": True, "mfa_token": challenge}
        from app.auth.mfa import verify_totp

        factor = await db.scalar(
            select(MFAFactor).where(
                MFAFactor.user_id == user.id,
                MFAFactor.verified_at.is_not(None),
                MFAFactor.disabled_at.is_(None),
            )
        )
        if not factor or not verify_totp(factor.secret_encrypted, body.otp):
            await audit.record(db, "LOGIN_FAILED", user_id=user.id, result="mfa", request=request)
            await db.commit()
            raise HTTPException(401, GENERIC_AUTH)
        factor.last_used_at = datetime.now(timezone.utc)
    await _establish(response, db, user, request)
    await audit.record(db, "LOGIN_SUCCESS", user_id=user.id, request=request)
    send_mail(user.email, "new_login")
    await db.commit()
    return to_out(user, mfa_enabled=await _mfa_on(db, user.id))


@router.post("/logout")
async def logout(request: Request, response: Response, db: AsyncSession = Depends(get_db)):
    token = request.cookies.get("mind_session")
    if token:
        session = await get_session(db, token)
        if session:
            await revoke_session(db, session)
            await audit.record(db, "LOGOUT", user_id=session.user_id, request=request)
            await db.commit()
    clear_session_cookie(response)
    return {"ok": True}


@router.get("/me", response_model=UserOut)
async def me(request: Request, user: User = Depends(get_current_user), db: AsyncSession = Depends(get_db)):
    return to_out(user, mfa_enabled=await _mfa_on(db, user.id))


@router.post("/verify-email")
async def verify_email(body: TokenIn, request: Request, response: Response, db: AsyncSession = Depends(get_db)):
    _limit(request, "verify", 12, 3600)
    row = await _consume_token(db, body.token.strip(), "verify_email")
    user = await db.get(User, row.user_id)
    if not user or user.deleted_at:
        raise HTTPException(400, "This link is invalid or has already been used.")
    user.email_verified_at = datetime.now(timezone.utc)
    user.status = "active"
    await _establish(response, db, user, request)
    await audit.record(db, "EMAIL_VERIFIED", user_id=user.id, request=request)
    await db.commit()
    return to_out(user)


@router.post("/resend-verification")
async def resend_verification(request: Request, user: User = Depends(get_current_user), db: AsyncSession = Depends(get_db)):
    _limit(request, "verify", 8, 3600)
    if user.email_verified_at:
        return {"ok": True}
    raw = await _issue_token(db, user.id, "verify_email", 24)
    send_mail(user.email, "verify", link=_link("/verify-email", raw))
    await db.commit()
    return {"ok": True}


@router.post("/forgot-password")
async def forgot_password(body: EmailIn, request: Request, db: AsyncSession = Depends(get_db)):
    _limit(request, "forgot", 3, 900)
    email = normalize_email(body.email)
    user = await db.scalar(select(User).where(User.email == email, User.deleted_at.is_(None)))
    if user and user.password_hash:
        raw = await _issue_token(db, user.id, "reset_password", 0.5)
        send_mail(email, "reset", link=_link("/reset-password", raw))
        await audit.record(db, "PASSWORD_RESET_REQUESTED", user_id=user.id, request=request)
        await db.commit()
    return {"ok": True, "message": GENERIC_RESET}


@router.post("/reset-password")
async def reset_password(body: ResetIn, request: Request, response: Response, db: AsyncSession = Depends(get_db)):
    _limit(request, "reset", 6, 900)
    problem = passwords.validate_password(body.password)
    if problem:
        raise HTTPException(400, problem)
    row = await _consume_token(db, body.token.strip(), "reset_password")
    user = await db.get(User, row.user_id)
    if not user or user.deleted_at:
        raise HTTPException(400, "This link is invalid or has already been used.")
    user.password_hash = passwords.hash_password(body.password)
    user.password_changed_at = datetime.now(timezone.utc)
    await revoke_all_sessions(db, user.id)
    await _establish(response, db, user, request)
    send_mail(user.email, "password_changed")
    await audit.record(db, "PASSWORD_RESET_COMPLETED", user_id=user.id, request=request)
    await db.commit()
    return {"ok": True}


@router.post("/change-password")
async def change_password(
    body: PasswordIn,
    request: Request,
    response: Response,
    user: User = Depends(get_current_user),
    db: AsyncSession = Depends(get_db),
):
    if not verify_password(body.current_password, user.password_hash):
        raise HTTPException(401, GENERIC_AUTH)
    problem = passwords.validate_password(body.new_password)
    if problem:
        raise HTTPException(400, problem)
    user.password_hash = passwords.hash_password(body.new_password)
    user.password_changed_at = datetime.now(timezone.utc)
    current = getattr(request.state, "auth_session", None)
    await revoke_all_sessions(db, user.id, except_id=current.id if current else None)
    if current:
        current.reauth_at = datetime.now(timezone.utc)
        token = request.cookies.get("mind_session")
        if token:
            set_session_cookie(response, token)
    send_mail(user.email, "password_changed")
    await audit.record(db, "PASSWORD_CHANGED", user_id=user.id, request=request)
    await db.commit()
    return {"ok": True}


@router.post("/reauthenticate")
async def reauthenticate(
    body: ReauthIn,
    request: Request,
    response: Response,
    user: User = Depends(get_current_user),
    db: AsyncSession = Depends(get_db),
):
    if user.password_hash and not verify_password(body.password, user.password_hash):
        raise HTTPException(401, GENERIC_AUTH)
    if await _mfa_on(db, user.id):
        from app.auth.mfa import verify_totp

        factor = await db.scalar(
            select(MFAFactor).where(
                MFAFactor.user_id == user.id,
                MFAFactor.verified_at.is_not(None),
                MFAFactor.disabled_at.is_(None),
            )
        )
        if not body.otp or not factor or not verify_totp(factor.secret_encrypted, body.otp):
            raise HTTPException(401, "Authenticator code required.")
    previous = getattr(request.state, "auth_session", None)
    if previous:
        await revoke_session(db, previous)
    await _establish(response, db, user, request)
    await audit.record(db, "REAUTH", user_id=user.id, request=request)
    await db.commit()
    return {"ok": True}


@router.post("/change-email")
async def change_email(body: EmailChangeIn, request: Request, user: User = Depends(get_current_user), db: AsyncSession = Depends(get_db)):
    session = getattr(request.state, "auth_session", None)
    if not recently_reauthed(session):
        raise HTTPException(403, "Re-authenticate to continue.")
    if not verify_password(body.password, user.password_hash):
        raise HTTPException(401, GENERIC_AUTH)
    new_email = normalize_email(body.new_email)
    if new_email == user.email:
        return {"ok": True}
    clash = await db.scalar(select(User).where(User.email == new_email, User.deleted_at.is_(None)))
    if clash:
        return {"ok": True, "message": "If this email can be used, we sent a confirmation link."}
    raw = await _issue_token(db, user.id, "change_email", 2, extra=new_email)
    send_mail(new_email, "email_change_verify", link=_link("/verify-email", raw) + "&purpose=email-change")
    await audit.record(db, "EMAIL_CHANGE_REQUESTED", user_id=user.id, request=request)
    await db.commit()
    return {"ok": True, "message": "Confirm the new address from the email we sent."}


@router.post("/confirm-email-change")
async def confirm_email_change(body: TokenIn, request: Request, db: AsyncSession = Depends(get_db)):
    row = await _consume_token(db, body.token.strip(), "change_email")
    user = await db.get(User, row.user_id)
    if not user or user.deleted_at or not row.extra:
        raise HTTPException(400, "This link is invalid or has already been used.")
    previous = user.email
    user.email = row.extra
    user.email_verified_at = datetime.now(timezone.utc)
    user.status = "active"
    send_mail(previous, "email_changed")
    await audit.record(db, "EMAIL_CHANGED", user_id=user.id, request=request)
    await db.commit()
    return to_out(user)


@router.get("/providers")
async def providers():
    from app.auth.oauth import available_providers

    return {"providers": available_providers()}


@router.get("/dev/outbox")
async def dev_outbox():
    settings = get_settings()
    if settings.app_env != "development":
        raise HTTPException(404, "Not found")
    return recent_outbox()
