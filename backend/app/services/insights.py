from __future__ import annotations

from collections import Counter
from uuid import UUID

from sqlalchemy import select
from sqlalchemy.ext.asyncio import AsyncSession

from app.ai.parse import extract_json
from app.ai.router import LLMRouter
from app.models import Conversation, Insight, PsychologicalContext, UserMemory


async def generate_insights(db: AsyncSession, user_id: UUID) -> list[Insight]:
    existing = list(
        (
            await db.scalars(
                select(Insight).where(Insight.user_id == user_id, Insight.status.in_(["active", "saved"]))
            )
        ).all()
    )
    existing_statements = {i.statement for i in existing}

    conv_ids = list(
        (
            await db.scalars(select(Conversation.id).where(Conversation.user_id == user_id))
        ).all()
    )
    if not conv_ids:
        return existing

    rows = list(
        (
            await db.scalars(
                select(PsychologicalContext).where(PsychologicalContext.conversation_id.in_(conv_ids))
            )
        ).all()
    )
    emotions: Counter[str] = Counter()
    behaviors: Counter[str] = Counter()
    cognitions: Counter[str] = Counter()
    mechanisms: Counter[str] = Counter()
    for row in rows:
        payload = row.payload or {}
        emotions.update(payload.get("emotions") or [])
        behaviors.update(payload.get("behaviors") or [])
        cognitions.update(payload.get("cognitivePatterns") or [])
        mechanisms.update(payload.get("possibleMechanisms") or [])

    candidates: list[tuple[str, str, str]] = []
    if behaviors:
        top, n = behaviors.most_common(1)[0]
        if n >= 2:
            candidates.append(
                (
                    "behavioral",
                    f"A recurring move in these conversations is {top}. It may be doing short-term work (relief, stimulation, escape) even if it conflicts with longer-term aims.",
                    "Observation from repeated behavioral tags — a hypothesis, not a trait.",
                )
            )
    if cognitions:
        top, n = cognitions.most_common(1)[0]
        if n >= 2:
            candidates.append(
                (
                    "cognitive",
                    f"A recurring cognitive pattern appears to be {top}. That is a description of process, not a diagnosis.",
                    "Repeated cognitive-pattern labels across conversations.",
                )
            )
    if emotions:
        top, n = emotions.most_common(1)[0]
        if n >= 2:
            candidates.append(
                (
                    "emotional",
                    f"{top.capitalize()} shows up often enough in what you describe that it may be a useful signal rather than background noise.",
                    "Repeated emotion mentions.",
                )
            )
    if mechanisms:
        top, n = mechanisms.most_common(1)[0]
        if n >= 2:
            candidates.append(
                (
                    "learning",
                    f"One possible maintaining mechanism is {top}. If that is right, the leverage is usually in the first reinforcing step, not in self-criticism.",
                    "Repeated mechanism hypotheses.",
                )
            )

    created = []
    refined = await _refine_insights(candidates)
    for kind, statement, rationale in refined:
        if statement in existing_statements:
            continue
        insight = Insight(
            user_id=user_id,
            insight_type=kind,
            statement=statement,
            rationale=rationale,
            status="active",
        )
        db.add(insight)
        created.append(insight)
        db.add(
            UserMemory(
                user_id=user_id,
                kind="pattern",
                content=statement,
                confidence="tentative",
            )
        )
    await db.flush()
    return existing + created


async def _refine_insights(candidates: list[tuple[str, str, str]]) -> list[tuple[str, str, str]]:
    if not candidates:
        return candidates
    router = LLMRouter()
    if not router.available:
        return candidates
    raw = await router.complete(
        "reasoning",
        [
            {
                "role": "system",
                "content": (
                    "You refine pattern hypotheses for a neuroscience/psychology education app. "
                    "Do not diagnose. Keep each statement tentative and specific. "
                    "Return JSON: {items:[{type,statement,rationale}]}"
                ),
            },
            {
                "role": "user",
                "content": (
                    "Rewrite these observations so they are clearer and more useful, "
                    f"without adding facts that are not implied:\n{candidates}"
                ),
            },
        ],
        json_mode=bool(router.provider() and router.provider().json_mode),
        max_tokens=700,
    )
    parsed = extract_json(raw) if raw else None
    items = parsed.get("items") if isinstance(parsed, dict) else None
    if not isinstance(items, list):
        return candidates
    out: list[tuple[str, str, str]] = []
    for item, fallback in zip(items, candidates):
        if not isinstance(item, dict):
            out.append(fallback)
            continue
        kind = str(item.get("type") or fallback[0])
        statement = str(item.get("statement") or fallback[1]).strip()
        rationale = str(item.get("rationale") or fallback[2]).strip()
        out.append((kind, statement or fallback[1], rationale or fallback[2]))
    return out or candidates
