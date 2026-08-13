from __future__ import annotations

import asyncio
import json
from datetime import datetime, timezone
from uuid import UUID

from fastapi import APIRouter, Depends, HTTPException, Request
from fastapi.responses import StreamingResponse
from pydantic import BaseModel
from sqlalchemy import select
from sqlalchemy.ext.asyncio import AsyncSession
from sqlalchemy.orm import selectinload

from app.agents.pipeline import ConversationPipeline
from app.database import get_db
from app.models import Conversation, ConversationState, Message, User
from app.services.auth import require_verified as get_current_user

router = APIRouter(prefix="/conversations", tags=["conversations"])
pipeline = ConversationPipeline()


class CreateConversation(BaseModel):
    title: str = "New exploration"


class SendMessage(BaseModel):
    content: str


def _sse(payload: dict) -> str:
    # Trailing comment padding helps proxies flush each event instead of buffering.
    return f"data: {json.dumps(payload, ensure_ascii=False)}\n\n: {'.' * 512}\n\n"


@router.get("")
async def list_conversations(
    user: User = Depends(get_current_user), db: AsyncSession = Depends(get_db)
):
    rows = (
        await db.scalars(
            select(Conversation)
            .where(Conversation.user_id == user.id, Conversation.archived_at.is_(None))
            .order_by(Conversation.updated_at.desc())
        )
    ).all()
    return [
        {"id": str(c.id), "title": c.title, "updated_at": c.updated_at.isoformat()}
        for c in rows
    ]


@router.post("")
async def create_conversation(
    body: CreateConversation,
    user: User = Depends(get_current_user),
    db: AsyncSession = Depends(get_db),
):
    convo = Conversation(user_id=user.id, title=body.title)
    db.add(convo)
    await db.flush()
    db.add(ConversationState(conversation_id=convo.id))
    await db.commit()
    return {"id": str(convo.id), "title": convo.title}


@router.get("/{conversation_id}")
async def get_conversation(
    conversation_id: UUID,
    user: User = Depends(get_current_user),
    db: AsyncSession = Depends(get_db),
):
    convo = await db.scalar(
        select(Conversation)
        .options(selectinload(Conversation.messages))
        .where(Conversation.id == conversation_id, Conversation.user_id == user.id)
    )
    if not convo:
        raise HTTPException(404, "Conversation not found")
    return {
        "id": str(convo.id),
        "title": convo.title,
        "messages": [
            {
                "id": str(m.id),
                "role": m.role,
                "content": m.content,
                "structured": m.structured_payload,
                "created_at": m.created_at.isoformat(),
            }
            for m in convo.messages
        ],
    }


@router.delete("/{conversation_id}")
async def delete_conversation(
    conversation_id: UUID,
    user: User = Depends(get_current_user),
    db: AsyncSession = Depends(get_db),
):
    convo = await db.scalar(
        select(Conversation).where(Conversation.id == conversation_id, Conversation.user_id == user.id)
    )
    if not convo:
        raise HTTPException(404, "Conversation not found")
    await db.delete(convo)
    await db.commit()
    return {"ok": True}


@router.post("/{conversation_id}/messages")
async def send_message(
    conversation_id: UUID,
    body: SendMessage,
    user: User = Depends(get_current_user),
    db: AsyncSession = Depends(get_db),
):
    convo = await db.scalar(
        select(Conversation)
        .options(selectinload(Conversation.messages))
        .where(Conversation.id == conversation_id, Conversation.user_id == user.id)
    )
    if not convo:
        raise HTTPException(404, "Conversation not found")
    text = body.content.strip()
    if not text:
        raise HTTPException(400, "Message is empty")

    user_msg = Message(conversation_id=convo.id, role="user", content=text)
    db.add(user_msg)
    await db.flush()

    result = await pipeline.run(db, user.id, convo.id, text, convo.messages)
    assistant = Message(
        conversation_id=convo.id,
        role="assistant",
        content=result["markdown"],
        structured_payload=result,
    )
    db.add(assistant)
    if convo.title in {"New exploration", "Untitled"} and len(text) > 8:
        convo.title = text[:72]
    convo.updated_at = datetime.now(timezone.utc)
    await db.commit()
    await db.refresh(assistant)
    return {
        "id": str(assistant.id),
        "role": "assistant",
        "content": assistant.content,
        "structured": result,
        "created_at": assistant.created_at.isoformat(),
    }


@router.post("/{conversation_id}/messages/stream")
async def send_message_stream(
    conversation_id: UUID,
    body: SendMessage,
    request: Request,
    user: User = Depends(get_current_user),
    db: AsyncSession = Depends(get_db),
):
    """SSE stream: status → delta (safe text) → done message."""
    convo = await db.scalar(
        select(Conversation)
        .options(selectinload(Conversation.messages))
        .where(Conversation.id == conversation_id, Conversation.user_id == user.id)
    )
    if not convo:
        raise HTTPException(404, "Conversation not found")
    text = body.content.strip()
    if not text:
        raise HTTPException(400, "Message is empty")

    history = list(convo.messages)
    user_msg = Message(conversation_id=convo.id, role="user", content=text)
    db.add(user_msg)
    await db.flush()

    queue: asyncio.Queue[dict | None] = asyncio.Queue()

    async def on_progress(stage: str, label: str) -> None:
        await queue.put({"type": "status", "stage": stage, "label": label})

    async def produce() -> None:
        try:
            result = await pipeline.run(
                db, user.id, convo.id, text, history, on_progress=on_progress
            )
            await queue.put({"type": "status", "stage": "reveal", "label": "Showing the analysis…"})
            for chunk in pipeline.markdown_chunks(result.get("markdown") or "", size=28):
                if await request.is_disconnected():
                    break
                await queue.put({"type": "delta", "text": chunk})
                await asyncio.sleep(0.035)
            assistant = Message(
                conversation_id=convo.id,
                role="assistant",
                content=result["markdown"],
                structured_payload=result,
            )
            db.add(assistant)
            if convo.title in {"New exploration", "Untitled"} and len(text) > 8:
                convo.title = text[:72]
            convo.updated_at = datetime.now(timezone.utc)
            await db.commit()
            await db.refresh(assistant)
            await queue.put(
                {
                    "type": "done",
                    "message": {
                        "id": str(assistant.id),
                        "role": "assistant",
                        "content": assistant.content,
                        "structured": result,
                        "created_at": assistant.created_at.isoformat(),
                    },
                    "title": convo.title,
                }
            )
        except Exception:
            await db.rollback()
            await queue.put({"type": "error", "detail": "The exploration could not continue."})
        finally:
            await queue.put(None)

    async def event_gen():
        task = asyncio.create_task(produce())
        try:
            yield _sse({"type": "status", "stage": "start", "label": "Starting…"})
            while True:
                item = await queue.get()
                if item is None:
                    break
                yield _sse(item)
                if item.get("type") in {"done", "error"}:
                    break
        finally:
            if not task.done():
                task.cancel()
                try:
                    await task
                except asyncio.CancelledError:
                    pass
            else:
                # Ensure producer finished cleanup (commit / sentinel).
                try:
                    await task
                except Exception:
                    pass

    return StreamingResponse(
        event_gen(),
        media_type="text/event-stream",
        headers={
            "Cache-Control": "no-cache, no-transform",
            "Connection": "keep-alive",
            "X-Accel-Buffering": "no",
        },
    )
