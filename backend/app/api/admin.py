from __future__ import annotations

from fastapi import APIRouter, Depends
from sqlalchemy import func, select
from sqlalchemy.ext.asyncio import AsyncSession

from app.database import get_db
from app.models import (
    AccuracyRule,
    AiTrace,
    Concept,
    KnowledgeChunk,
    PromptVersion,
    ResearchPaper,
    SafetyEvent,
    User,
)
from app.services.auth import require_admin

router = APIRouter(prefix="/admin", tags=["admin"])


@router.get("/overview")
async def overview(admin: User = Depends(require_admin), db: AsyncSession = Depends(get_db)):
    async def count(model) -> int:
        return int(await db.scalar(select(func.count()).select_from(model)) or 0)

    papers = (await db.scalars(select(ResearchPaper).order_by(ResearchPaper.ingested_at.desc()).limit(20))).all()
    safety = (await db.scalars(select(SafetyEvent).order_by(SafetyEvent.created_at.desc()).limit(20))).all()
    traces = (await db.scalars(select(AiTrace).order_by(AiTrace.created_at.desc()).limit(20))).all()
    return {
        "counts": {
            "users": await count(User),
            "concepts": await count(Concept),
            "papers": await count(ResearchPaper),
            "chunks": await count(KnowledgeChunk),
            "prompts": await count(PromptVersion),
            "safety_events": await count(SafetyEvent),
        },
        "papers": [
            {
                "id": str(p.id),
                "title": p.title,
                "year": p.year,
                "review_status": p.review_status,
                "study_type": p.study_type,
                "doi": p.doi,
                "pmid": p.pmid,
            }
            for p in papers
        ],
        "safety": [
            {"level": s.risk_level, "categories": s.categories, "action": s.action, "at": s.created_at.isoformat()}
            for s in safety
        ],
        "traces": [
            {"task": t.task, "model": t.model, "tokens_in": t.tokens_in, "tokens_out": t.tokens_out, "latency_ms": t.latency_ms}
            for t in traces
        ],
        "admin": admin.email,
    }


@router.get("/accuracy-rules")
async def accuracy_rules(admin: User = Depends(require_admin), db: AsyncSession = Depends(get_db)):
    rows = (await db.scalars(select(AccuracyRule))).all()
    return [{"pattern": r.pattern, "kind": r.kind, "correction": r.correction} for r in rows]
