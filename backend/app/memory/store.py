from __future__ import annotations

from uuid import UUID

from sqlalchemy import select
from sqlalchemy.ext.asyncio import AsyncSession

from app.models import UserMemory


class MemoryStore:
    """Long-term user patterns. Never mixed into the scientific knowledge index."""

    async def list_active(self, db: AsyncSession, user_id: UUID, limit: int = 12) -> list[UserMemory]:
        rows = await db.scalars(
            select(UserMemory)
            .where(UserMemory.user_id == user_id, UserMemory.active.is_(True))
            .order_by(UserMemory.created_at.desc())
            .limit(limit)
        )
        return list(rows)

    async def remember(
        self,
        db: AsyncSession,
        user_id: UUID,
        kind: str,
        content: str,
        conversation_id: UUID | None,
    ) -> UserMemory | None:
        existing = await db.scalars(
            select(UserMemory).where(
                UserMemory.user_id == user_id,
                UserMemory.active.is_(True),
                UserMemory.content == content,
            )
        )
        if existing.first():
            return None
        memory = UserMemory(
            user_id=user_id,
            kind=kind,
            content=content,
            confidence="tentative",
            source_conversation_id=conversation_id,
        )
        db.add(memory)
        return memory
