from __future__ import annotations

from uuid import UUID

from fastapi import Request
from sqlalchemy.ext.asyncio import AsyncSession

from app.models.auth import SecurityEvent


def client_meta(request: Request | None) -> tuple[str | None, str | None]:
    if request is None:
        return None, None
    forwarded = request.headers.get("x-forwarded-for", "")
    ip = forwarded.split(",")[0].strip() if forwarded else (request.client.host if request.client else None)
    agent = (request.headers.get("user-agent") or "")[:300]
    return ip, agent or None


async def record(
    db: AsyncSession,
    event: str,
    *,
    user_id: UUID | None = None,
    result: str = "ok",
    request: Request | None = None,
) -> None:
    ip, agent = client_meta(request)
    db.add(
        SecurityEvent(
            user_id=user_id,
            event=event,
            result=result,
            ip_address=ip,
            user_agent=agent,
        )
    )
