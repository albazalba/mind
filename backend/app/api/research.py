from __future__ import annotations

from uuid import UUID

from fastapi import APIRouter, Depends, Query
from sqlalchemy import select
from sqlalchemy.ext.asyncio import AsyncSession

from app.ai.parse import extract_json
from app.ai.router import LLMRouter
from app.database import get_db
from app.models import Concept, ConceptRelation, ResearchPaper, User
from app.retrieval.knowledge import KnowledgeRetriever
from app.retrieval.research import ResearchRetriever
from app.services.auth import get_optional_user
from app.services.prompts import load_prompt

router = APIRouter(tags=["research"])
research = ResearchRetriever()
knowledge = KnowledgeRetriever()


@router.get("/research")
async def search_research(
    q: str = "",
    domain: str | None = None,
    study_type: str | None = None,
    recent: bool = False,
    live: bool = False,
    db: AsyncSession = Depends(get_db),
    _user: User | None = Depends(get_optional_user),
):
    filters = {"study_type": study_type, "recent": recent}
    local = await research.local(db, q, filters)
    concepts = await knowledge.retrieve(db, q, limit=8) if q else []
    if domain:
        concepts = [c for c in concepts if c.domain == domain or domain in {c.domain, "all"}]

    live_papers = []
    if live and q:
        live_papers = await research.pubmed(q)

    high = sum(1 for p in local if p.evidence_strength == "high")
    synthesized = await _synthesize(q, concepts, local)
    return {
        "query": q,
        "short_answer": synthesized.get("short_answer") or _short_answer(q, concepts, local),
        "mechanisms": synthesized.get("mechanisms") or [c.explanation for c in concepts[:4]],
        "evidence_strength": synthesized.get("evidence_strength")
        or ("high" if high >= 2 else ("moderate" if local else "limited")),
        "disagreement": synthesized.get("disagreement")
        or (
            "Researchers often agree that an effect exists while disagreeing on how large it is, "
            "or which mechanism matters most."
            if local or concepts
            else ""
        ),
        "limitations": synthesized.get("limitations")
        or (
            "Answers prefer MIND’s reviewed papers. Live PubMed hits are optional leads and are not auto-trusted."
            if local or concepts
            else "No reviewed sources matched, so any explanation should stay tentative."
        ),
        "concepts": [c.__dict__ for c in concepts],
        "papers": [_paper_out(p) for p in local],
        "live": [
            {
                "title": p.title,
                "year": p.year,
                "journal": p.journal,
                "doi": p.doi,
                "pmid": p.pmid,
                "study_type": p.study_type,
                "evidence_strength": p.evidence_strength,
                "url": p.url,
                "authors": p.authors,
                "source": "pubmed",
            }
            for p in live_papers
        ],
    }


@router.get("/concepts")
async def list_concepts(domain: str | None = None, db: AsyncSession = Depends(get_db)):
    stmt = select(Concept).order_by(Concept.name)
    if domain:
        stmt = stmt.where(Concept.domain == domain)
    rows = (await db.scalars(stmt)).all()
    return [
        {
            "slug": c.slug,
            "name": c.name,
            "domain": c.domain,
            "definition": c.definition,
            "evidence_level": c.evidence_level,
        }
        for c in rows
    ]


@router.get("/concepts/{slug}")
async def get_concept(slug: str, db: AsyncSession = Depends(get_db)):
    concept = await db.scalar(select(Concept).where(Concept.slug == slug))
    if not concept:
        from fastapi import HTTPException

        raise HTTPException(404, "Concept not found")
    related = await knowledge.neighbors(db, slug)
    rel_rows = (
        await db.scalars(
            select(ConceptRelation).where(
                (ConceptRelation.from_id == concept.id) | (ConceptRelation.to_id == concept.id)
            )
        )
    ).all()
    return {
        "slug": concept.slug,
        "name": concept.name,
        "domain": concept.domain,
        "definition": concept.definition,
        "explanation": concept.explanation,
        "content": concept.content,
        "evidence_level": concept.evidence_level,
        "faq": concept.faq,
        "keywords": concept.keywords,
        "updated_at": concept.updated_at.isoformat(),
        "related": [
            {"slug": r.slug, "name": r.name, "domain": r.domain, "definition": r.definition}
            for r in related
        ],
        "relation_count": len(rel_rows),
    }


@router.get("/papers/{paper_id}")
async def get_paper(paper_id: UUID, db: AsyncSession = Depends(get_db)):
    paper = await db.get(ResearchPaper, paper_id)
    if not paper or paper.review_status != "approved":
        from fastapi import HTTPException

        raise HTTPException(404, "Paper not found")
    return _paper_out(paper)


def _paper_out(p: ResearchPaper) -> dict:
    return {
        "id": str(p.id),
        "title": p.title,
        "year": p.year,
        "journal": p.journal,
        "doi": p.doi,
        "pmid": p.pmid,
        "abstract": p.abstract,
        "study_type": p.study_type,
        "population": p.population,
        "sample_size": p.sample_size,
        "findings": p.findings,
        "limitations": p.limitations,
        "evidence_strength": p.evidence_strength,
        "url": p.url or (f"https://pubmed.ncbi.nlm.nih.gov/{p.pmid}/" if p.pmid else ""),
    }


async def _synthesize(query: str, concepts, papers) -> dict:
    router = LLMRouter()
    if not query or not router.available or (not concepts and not papers):
        return {}
    raw = await router.complete(
        "research",
        [
            {"role": "system", "content": load_prompt("research/synthesis.md")},
            {
                "role": "user",
                "content": (
                    "Synthesize a careful answer. Return JSON with keys "
                    "short_answer, mechanisms (array of strings), evidence_strength, disagreement, limitations. "
                    "Use only the supplied sources. Do not invent papers.\n"
                    f"Question: {query}\n"
                    f"Concepts: {[{'name': c.name, 'definition': c.definition, 'evidence_level': c.evidence_level} for c in concepts[:6]]}\n"
                    f"Papers: {[{'title': p.title, 'year': p.year, 'study_type': p.study_type, 'findings': p.findings, 'doi': p.doi, 'pmid': p.pmid} for p in papers[:6]]}"
                ),
            },
        ],
        json_mode=bool(router.provider() and router.provider().json_mode),
        max_tokens=900,
    )
    parsed = extract_json(raw) if raw else None
    if not parsed:
        return {"short_answer": raw} if raw else {}
    out: dict = {}
    if isinstance(parsed.get("short_answer"), str):
        out["short_answer"] = parsed["short_answer"]
    if isinstance(parsed.get("mechanisms"), list):
        out["mechanisms"] = [str(item) for item in parsed["mechanisms"][:6]]
    if parsed.get("evidence_strength"):
        out["evidence_strength"] = parsed["evidence_strength"]
    if parsed.get("disagreement"):
        out["disagreement"] = parsed["disagreement"]
    if parsed.get("limitations"):
        out["limitations"] = parsed["limitations"]
    return out


def _short_answer(q: str, concepts, papers) -> str:
    if papers and concepts:
        top = concepts[0]
        return (
            f"{top.name}: {top.definition} "
            f"The library also has reviewed paper(s) related to this question."
        )
    if concepts:
        top = concepts[0]
        return (
            f"{top.name}: {top.definition} "
            f"Related ideas were found in the knowledge library, but few or no reviewed papers matched yet."
        )
    if papers:
        return (
            f"Reviewed literature in this library includes work such as “{papers[0].title}”. "
            f"Open the papers below for findings and limits."
        )
    if q:
        return (
            "Nothing close enough was found in the reviewed library yet. "
            "Try a shorter phrase, or turn on live PubMed for unreviewed leads."
        )
    return "Ask a mechanism question — for example, how chronic stress affects memory."
