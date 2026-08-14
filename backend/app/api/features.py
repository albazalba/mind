from __future__ import annotations

from uuid import UUID

from fastapi import APIRouter, Depends, HTTPException
from pydantic import BaseModel
from sqlalchemy import select
from sqlalchemy.ext.asyncio import AsyncSession

from app.agents.explain_brain import build_chain_async
from app.agents.thought_explorer import explore_thought_async
from app.database import get_db
from app.models import Conversation, Experiment, Insight, SavedConcept, User
from app.services.auth import require_verified as get_current_user
from app.services.feature_safety import (
    assess_feature_text,
    explain_brain_safety_response,
    thought_explorer_safety_response,
)
from app.services.insights import generate_insights

router = APIRouter(tags=["features"])


class ExplainIn(BaseModel):
    experience: str


class ThoughtIn(BaseModel):
    thought: str
    situation: str | None = None


class ExperimentIn(BaseModel):
    name: str
    rationale: str = ""
    protocol: str
    prediction: str | None = None
    conversation_id: UUID | None = None


class ExperimentUpdate(BaseModel):
    prediction: str | None = None
    outcome: str | None = None
    reflection: str | None = None
    status: str | None = None


class InsightUpdate(BaseModel):
    status: str
    correction: str | None = None


class SaveConceptIn(BaseModel):
    concept_id: UUID | None = None
    slug: str | None = None


@router.post("/explain-brain")
async def explain_brain(body: ExplainIn, user: User = Depends(get_current_user)):
    text = body.experience.strip()
    if len(text) < 8:
        raise HTTPException(400, "Describe the experience in a little more detail.")
    safety = assess_feature_text(text)
    if safety.block_pipeline:
        return explain_brain_safety_response(text, safety)
    return await build_chain_async(text)


@router.post("/thought-explorer")
async def thought_explorer(body: ThoughtIn, user: User = Depends(get_current_user)):
    text = body.thought.strip()
    if len(text) < 8:
        raise HTTPException(400, "Enter the thought as you actually hear it.")
    safety = assess_feature_text(text)
    if safety.block_pipeline:
        return thought_explorer_safety_response(text, body.situation, safety)
    return await explore_thought_async(text, body.situation)


@router.get("/insights")
async def list_insights(
    user: User = Depends(get_current_user), db: AsyncSession = Depends(get_db)
):
    rows = await generate_insights(db, user.id)
    await db.commit()
    return [
        {
            "id": str(i.id),
            "type": i.insight_type,
            "statement": i.statement,
            "rationale": i.rationale,
            "status": i.status,
            "correction": i.correction,
            "created_at": i.created_at.isoformat() if i.created_at else None,
        }
        for i in rows
    ]


@router.post("/insights/{insight_id}")
async def update_insight(
    insight_id: UUID,
    body: InsightUpdate,
    user: User = Depends(get_current_user),
    db: AsyncSession = Depends(get_db),
):
    insight = await db.scalar(select(Insight).where(Insight.id == insight_id, Insight.user_id == user.id))
    if not insight:
        raise HTTPException(404, "Insight not found")
    if body.status not in {"active", "saved", "rejected", "corrected"}:
        raise HTTPException(400, "Invalid status")
    insight.status = body.status
    if body.correction:
        insight.correction = body.correction
        insight.status = "corrected"
    await db.commit()
    return {"ok": True, "status": insight.status}


@router.get("/experiments")
async def list_experiments(
    user: User = Depends(get_current_user), db: AsyncSession = Depends(get_db)
):
    rows = (
        await db.scalars(
            select(Experiment).where(Experiment.user_id == user.id).order_by(Experiment.created_at.desc())
        )
    ).all()
    return [_exp(e) for e in rows]


@router.post("/experiments")
async def create_experiment(
    body: ExperimentIn,
    user: User = Depends(get_current_user),
    db: AsyncSession = Depends(get_db),
):
    if body.conversation_id:
        owned = await db.scalar(
            select(Conversation).where(Conversation.id == body.conversation_id, Conversation.user_id == user.id)
        )
        if not owned:
            raise HTTPException(404, "Conversation not found")
    exp = Experiment(
        user_id=user.id,
        conversation_id=body.conversation_id,
        name=body.name,
        rationale=body.rationale,
        protocol=body.protocol,
        prediction=body.prediction,
        status="active" if body.prediction else "proposed",
    )
    db.add(exp)
    await db.commit()
    await db.refresh(exp)
    return _exp(exp)


@router.post("/experiments/{experiment_id}")
async def update_experiment(
    experiment_id: UUID,
    body: ExperimentUpdate,
    user: User = Depends(get_current_user),
    db: AsyncSession = Depends(get_db),
):
    exp = await db.scalar(
        select(Experiment).where(Experiment.id == experiment_id, Experiment.user_id == user.id)
    )
    if not exp:
        raise HTTPException(404, "Experiment not found")
    for field in ("prediction", "outcome", "reflection", "status"):
        value = getattr(body, field)
        if value is not None:
            setattr(exp, field, value)
    if body.outcome and exp.status == "active":
        exp.status = "completed"
    await db.commit()
    return _exp(exp)


@router.post("/saved-concepts")
async def save_concept(
    body: SaveConceptIn,
    user: User = Depends(get_current_user),
    db: AsyncSession = Depends(get_db),
):
    from app.models import Concept

    concept_id = body.concept_id
    if body.slug and not concept_id:
        concept = await db.scalar(select(Concept).where(Concept.slug == body.slug))
        if not concept:
            raise HTTPException(404, "Concept not found")
        concept_id = concept.id
    if not concept_id:
        raise HTTPException(400, "concept_id or slug required")
    existing = await db.get(SavedConcept, {"user_id": user.id, "concept_id": concept_id})
    if not existing:
        db.add(SavedConcept(user_id=user.id, concept_id=concept_id))
        await db.commit()
    return {"ok": True}


@router.get("/saved-concepts")
async def list_saved(
    user: User = Depends(get_current_user), db: AsyncSession = Depends(get_db)
):
    from app.models import Concept

    rows = (await db.scalars(select(SavedConcept).where(SavedConcept.user_id == user.id))).all()
    out = []
    for row in rows:
        concept = await db.get(Concept, row.concept_id)
        if concept:
            out.append({"slug": concept.slug, "name": concept.name, "definition": concept.definition})
    return out


def _exp(e: Experiment) -> dict:
    return {
        "id": str(e.id),
        "name": e.name,
        "rationale": e.rationale,
        "protocol": e.protocol,
        "prediction": e.prediction,
        "outcome": e.outcome,
        "reflection": e.reflection,
        "status": e.status,
        "created_at": e.created_at.isoformat() if e.created_at else None,
    }
