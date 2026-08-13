from __future__ import annotations

from datetime import datetime, timezone
from uuid import UUID

import jwt
from fastapi import Depends, HTTPException, Request, status
from sqlalchemy import select
from sqlalchemy.ext.asyncio import AsyncSession

from app.auth.passwords import passwords
from app.auth.sessions import (
    COOKIE_NAME,
    clear_session_cookie,
    create_session,
    get_session,
    recently_reauthed,
    set_session_cookie,
)
from app.config import get_settings
from app.database import get_db
from app.models import User

hash_password = passwords.hash_password
verify_password = passwords.verify_password


def create_token(user_id: UUID) -> str:
    """Legacy JWT helper kept for older cookies during rotation."""
    settings = get_settings()
    payload = {
        "sub": str(user_id),
        "exp": datetime.now(timezone.utc).timestamp() + settings.jwt_expire_minutes * 60,
    }
    return jwt.encode(payload, settings.jwt_secret, algorithm="HS256")


def _active_user_query():
    return select(User).where(User.deleted_at.is_(None))


def assert_account_usable(user: User) -> None:
    if user.status == "suspended":
        raise HTTPException(status_code=403, detail="This account is suspended.")
    if user.status == "deactivated":
        raise HTTPException(status_code=403, detail="This account is deactivated.")
    if user.status == "deleted" or user.deleted_at is not None:
        raise HTTPException(status_code=status.HTTP_401_UNAUTHORIZED, detail="Not authenticated")


async def get_current_user(request: Request, db: AsyncSession = Depends(get_db)) -> User:
    token = request.cookies.get(COOKIE_NAME)
    if not token:
        auth = request.headers.get("authorization", "")
        if auth.lower().startswith("bearer "):
            token = auth.split(" ", 1)[1]
    if not token:
        raise HTTPException(status_code=status.HTTP_401_UNAUTHORIZED, detail="Not authenticated")

    session = await get_session(db, token)
    if session:
        user = await db.scalar(_active_user_query().where(User.id == session.user_id))
        if not user:
            raise HTTPException(status_code=status.HTTP_401_UNAUTHORIZED, detail="Not authenticated")
        assert_account_usable(user)
        request.state.auth_session = session
        return user

    settings = get_settings()
    try:
        payload = jwt.decode(token, settings.jwt_secret, algorithms=["HS256"])
        user_id = payload.get("sub")
    except jwt.PyJWTError as exc:
        raise HTTPException(status_code=status.HTTP_401_UNAUTHORIZED, detail="Invalid session") from exc
    user = await db.scalar(_active_user_query().where(User.id == user_id))
    if not user:
        raise HTTPException(status_code=status.HTTP_401_UNAUTHORIZED, detail="Not authenticated")
    assert_account_usable(user)
    request.state.auth_session = None
    return user


async def get_optional_user(request: Request, db: AsyncSession = Depends(get_db)) -> User | None:
    try:
        return await get_current_user(request, db)
    except HTTPException:
        return None


async def require_admin(user: User = Depends(get_current_user)) -> User:
    if user.role != "admin":
        raise HTTPException(status_code=403, detail="Admin only")
    return user


async def require_verified(user: User = Depends(get_current_user)) -> User:
    if get_settings().require_verified and not user.email_verified_at:
        raise HTTPException(status_code=403, detail="Verify your email to continue.")
    return user


async def require_reauth(request: Request, user: User = Depends(get_current_user)) -> User:
    session = getattr(request.state, "auth_session", None)
    if recently_reauthed(session):
        return user
    raise HTTPException(status_code=403, detail="Re-authenticate to continue.")


def require_ownership(resource_user_id: UUID, user: User) -> None:
    if resource_user_id != user.id and user.role != "admin":
        raise HTTPException(status_code=404, detail="Not found")


def require_permission(user: User, permission: str) -> None:
    if permission == "admin" and user.role != "admin":
        raise HTTPException(status_code=403, detail="Forbidden")
    if permission == "researcher" and user.role not in {"admin", "researcher"}:
        raise HTTPException(status_code=403, detail="Forbidden")
