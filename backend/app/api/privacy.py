from __future__ import annotations

from datetime import datetime, timezone

from fastapi import APIRouter, Depends, HTTPException, Request, Response
from pydantic import BaseModel
from sqlalchemy import select
from sqlalchemy.ext.asyncio import AsyncSession

from app.auth import audit
from app.auth.emails import send_mail
from app.auth.passwords import passwords
from app.auth.sessions import clear_session_cookie, recently_reauthed, revoke_all_sessions
from app.database import get_db
from app.models import Conversation, Experiment, Insight, Message, SavedConcept, User, UserMemory
from app.services.auth import require_verified

router = APIRouter(prefix="/privacy", tags=["privacy"])


class DeleteIn(BaseModel):
    password: str
    confirmation: str


@router.get("/export")
async def export_data(
    request: Request,
    user: User = Depends(require_verified),
    db: AsyncSession = Depends(get_db),
):
    session = getattr(request.state, "auth_session", None)
    if not recently_reauthed(session):
        raise HTTPException(403, "Re-authenticate to continue.")
    convos = (await db.scalars(select(Conversation).where(Conversation.user_id == user.id))).all()
    export_convos = []
    for convo in convos:
        messages = (await db.scalars(select(Message).where(Message.conversation_id == convo.id))).all()
        export_convos.append(
            {
                "id": str(convo.id),
                "title": convo.title,
                "created_at": convo.created_at.isoformat() if convo.created_at else None,
                "messages": [
                    {"role": m.role, "content": m.content, "created_at": m.created_at.isoformat()}
                    for m in messages
                ],
            }
        )
    insights = (await db.scalars(select(Insight).where(Insight.user_id == user.id))).all()
    experiments = (await db.scalars(select(Experiment).where(Experiment.user_id == user.id))).all()
    memories = (await db.scalars(select(UserMemory).where(UserMemory.user_id == user.id))).all()
    await audit.record(db, "DATA_EXPORTED", user_id=user.id, request=request)
    await db.commit()
    return {
        "exported_at": datetime.now(timezone.utc).isoformat(),
        "user": {"email": user.email, "display_name": user.display_name},
        "conversations": export_convos,
        "insights": [{"type": i.insight_type, "statement": i.statement, "status": i.status} for i in insights],
        "experiments": [
            {"name": e.name, "protocol": e.protocol, "prediction": e.prediction, "outcome": e.outcome}
            for e in experiments
        ],
        "memories": [{"kind": m.kind, "content": m.content} for m in memories],
    }


@router.post("/delete-account")
async def delete_account(
    body: DeleteIn,
    request: Request,
    response: Response,
    user: User = Depends(require_verified),
    db: AsyncSession = Depends(get_db),
):
    session = getattr(request.state, "auth_session", None)
    if not recently_reauthed(session):
        raise HTTPException(403, "Re-authenticate to continue.")
    if body.confirmation.strip().upper() != "DELETE":
        raise HTTPException(400, "Type DELETE to confirm.")
    if user.password_hash and not passwords.verify_password(body.password, user.password_hash):
        raise HTTPException(401, "Invalid email or password.")
    convos = (await db.scalars(select(Conversation).where(Conversation.user_id == user.id))).all()
    for convo in convos:
        await db.delete(convo)
    for model in (Insight, Experiment, UserMemory, SavedConcept):
        rows = (await db.scalars(select(model).where(model.user_id == user.id))).all()
        for row in rows:
            await db.delete(row)
    await revoke_all_sessions(db, user.id)
    previous = user.email
    user.deleted_at = datetime.now(timezone.utc)
    user.status = "deleted"
    user.email = f"deleted+{user.id}@invalid.local"
    user.password_hash = passwords.hash_password(passwords.hash_password(str(user.id))[:32] + "x")
    user.display_name = ""
    send_mail(previous, "account_deleted")
    await audit.record(db, "ACCOUNT_DELETED", user_id=user.id, request=request)
    await db.commit()
    clear_session_cookie(response)
    return {"ok": True}
