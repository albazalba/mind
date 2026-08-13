from __future__ import annotations

import re
from dataclasses import dataclass

from sqlalchemy import or_, select
from sqlalchemy.ext.asyncio import AsyncSession

from app.models import Concept, ConceptRelation, ResearchPaper, TherapeuticFramework


@dataclass
class RetrievedConcept:
    slug: str
    name: str
    domain: str
    definition: str
    explanation: str
    evidence_level: str
    score: float


class KnowledgeRetriever:
    async def retrieve(
        self,
        db: AsyncSession,
        query: str,
        limit: int = 6,
        prefer_slugs: list[str] | None = None,
    ) -> list[RetrievedConcept]:
        stop = {
            "this",
            "that",
            "with",
            "from",
            "have",
            "what",
            "when",
            "your",
            "does",
            "about",
            "they",
            "them",
            "then",
            "into",
            "just",
            "like",
            "keep",
            "very",
            "more",
            "some",
        }
        tokens = {t for t in re.findall(r"[a-zA-Z]{4,}", query.lower())} - stop
        preferred = set(prefer_slugs or [])
        concepts = (await db.scalars(select(Concept))).all()
        scored: list[RetrievedConcept] = []
        for concept in concepts:
            name = concept.name.lower()
            slug = concept.slug.lower()
            keywords = " ".join(concept.keywords or []).lower()
            definition = (concept.definition or "").lower()
            hits = 0.0
            for token in tokens:
                if token in name or token in slug.replace("-", " "):
                    hits += 3
                elif token in keywords:
                    hits += 2
                elif token in definition:
                    hits += 0.5
            if concept.slug in preferred:
                hits += 2
            if hits < 2 and concept.slug not in preferred:
                continue
            if hits <= 0:
                continue
            scored.append(
                RetrievedConcept(
                    slug=concept.slug,
                    name=concept.name,
                    domain=concept.domain,
                    definition=concept.definition,
                    explanation=concept.explanation,
                    evidence_level=concept.evidence_level,
                    score=hits,
                )
            )
        scored.sort(key=lambda item: item.score, reverse=True)
        return scored[:limit]

    async def neighbors(self, db: AsyncSession, slug: str, limit: int = 8) -> list[Concept]:
        concept = await db.scalar(select(Concept).where(Concept.slug == slug))
        if not concept:
            return []
        rels = (
            await db.scalars(
                select(ConceptRelation).where(
                    or_(ConceptRelation.from_id == concept.id, ConceptRelation.to_id == concept.id)
                )
            )
        ).all()
        ids = set()
        for rel in rels:
            ids.add(rel.to_id if rel.from_id == concept.id else rel.from_id)
        if not ids:
            return []
        found = (await db.scalars(select(Concept).where(Concept.id.in_(ids)))).all()
        return list(found)[:limit]

    async def frameworks(self, db: AsyncSession) -> list[TherapeuticFramework]:
        return list((await db.scalars(select(TherapeuticFramework))).all())

    async def verified_papers_for_slugs(
        self, db: AsyncSession, slugs: list[str], limit: int = 5
    ) -> list[ResearchPaper]:
        if not slugs:
            papers = (
                await db.scalars(
                    select(ResearchPaper)
                    .where(ResearchPaper.review_status == "approved")
                    .where(
                        or_(ResearchPaper.doi.is_not(None), ResearchPaper.pmid.is_not(None))
                    )
                    .limit(limit)
                )
            ).all()
            return list(papers)
        # Topic-linked papers are preferred; fall back to keyword-ish title match.
        like_clauses = [ResearchPaper.title.ilike(f"%{slug.replace('-', ' ')}%") for slug in slugs[:4]]
        papers = (
            await db.scalars(
                select(ResearchPaper)
                .where(ResearchPaper.review_status == "approved")
                .where(or_(ResearchPaper.doi.is_not(None), ResearchPaper.pmid.is_not(None)))
                .where(or_(*like_clauses) if like_clauses else True)
                .limit(limit)
            )
        ).all()
        if papers:
            return list(papers)
        return list(
            (
                await db.scalars(
                    select(ResearchPaper)
                    .where(ResearchPaper.review_status == "approved")
                    .where(or_(ResearchPaper.doi.is_not(None), ResearchPaper.pmid.is_not(None)))
                    .limit(limit)
                )
            ).all()
        )
