"""Load curated concepts, relations, frameworks, and verified papers."""

from __future__ import annotations

import asyncio

from sqlalchemy import select
from sqlalchemy.ext.asyncio import AsyncSession

from app.database import SessionLocal, engine, Base
from app.models import (
    AccuracyRule,
    Concept,
    ConceptRelation,
    KnowledgeChunk,
    ResearchPaper,
    TherapeuticFramework,
)
from app.seed_data import ACCURACY_RULES, CONCEPTS, FRAMEWORKS, PAPERS, RELATIONS


async def upsert_concepts(db: AsyncSession) -> dict[str, Concept]:
    by_slug: dict[str, Concept] = {}
    for item in CONCEPTS:
        existing = await db.scalar(select(Concept).where(Concept.slug == item["slug"]))
        if existing:
            for key, value in item.items():
                setattr(existing, key, value)
            by_slug[item["slug"]] = existing
        else:
            concept = Concept(**item)
            db.add(concept)
            await db.flush()
            by_slug[item["slug"]] = concept
        concept = by_slug[item["slug"]]
        chunk_exists = await db.scalar(
            select(KnowledgeChunk.id).where(
                KnowledgeChunk.concept_id == concept.id, KnowledgeChunk.source_kind == "concept"
            )
        )
        if not chunk_exists:
            db.add(
                KnowledgeChunk(
                    concept_id=concept.id,
                    content=f"{concept.name}. {concept.definition} {concept.explanation}",
                    source_kind="concept",
                )
            )
    return by_slug


async def upsert_relations(db: AsyncSession, by_slug: dict[str, Concept]) -> None:
    for source, target, relation, notes in RELATIONS:
        if source not in by_slug or target not in by_slug:
            continue
        exists = await db.scalar(
            select(ConceptRelation.id).where(
                ConceptRelation.from_id == by_slug[source].id,
                ConceptRelation.to_id == by_slug[target].id,
                ConceptRelation.relation == relation,
            )
        )
        if not exists:
            db.add(
                ConceptRelation(
                    from_id=by_slug[source].id,
                    to_id=by_slug[target].id,
                    relation=relation,
                    notes=notes,
                )
            )


async def upsert_frameworks(db: AsyncSession) -> None:
    for item in FRAMEWORKS:
        existing = await db.scalar(select(TherapeuticFramework).where(TherapeuticFramework.slug == item["slug"]))
        if existing:
            for key, value in item.items():
                setattr(existing, key, value)
        else:
            db.add(TherapeuticFramework(**item))


async def upsert_papers(db: AsyncSession) -> None:
    for item in PAPERS:
        existing = None
        if item.get("doi"):
            existing = await db.scalar(select(ResearchPaper).where(ResearchPaper.doi == item["doi"]))
        if not existing and item.get("pmid"):
            existing = await db.scalar(select(ResearchPaper).where(ResearchPaper.pmid == item["pmid"]))
        if existing:
            for key, value in item.items():
                setattr(existing, key, value)
            paper = existing
        else:
            paper = ResearchPaper(**item, review_status="approved")
            db.add(paper)
            await db.flush()
        chunk_exists = await db.scalar(
            select(KnowledgeChunk.id).where(KnowledgeChunk.paper_id == paper.id)
        )
        if not chunk_exists:
            db.add(
                KnowledgeChunk(
                    paper_id=paper.id,
                    content=f"{paper.title}. {paper.findings} {paper.abstract}",
                    source_kind="paper",
                )
            )


async def upsert_rules(db: AsyncSession) -> None:
    for item in ACCURACY_RULES:
        exists = await db.scalar(select(AccuracyRule.id).where(AccuracyRule.pattern == item["pattern"]))
        if not exists:
            db.add(AccuracyRule(**item))


async def run() -> None:
    async with engine.begin() as conn:
        await conn.run_sync(Base.metadata.create_all)
    async with SessionLocal() as db:
        by_slug = await upsert_concepts(db)
        await upsert_relations(db, by_slug)
        await upsert_frameworks(db)
        await upsert_papers(db)
        await upsert_rules(db)
        await db.commit()
    print(f"Seeded {len(CONCEPTS)} concepts, {len(PAPERS)} papers, {len(FRAMEWORKS)} frameworks.")


if __name__ == "__main__":
    asyncio.run(run())
