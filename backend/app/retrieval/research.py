from __future__ import annotations

import re
from dataclasses import dataclass, field

import httpx
import structlog
from sqlalchemy import or_, select
from sqlalchemy.ext.asyncio import AsyncSession

from app.config import get_settings
from app.models import ResearchPaper

log = structlog.get_logger("research")

STUDY_RANK = {
    "meta-analysis": 9,
    "systematic-review": 8,
    "rct": 7,
    "longitudinal": 6,
    "experimental": 5,
    "observational": 4,
    "correlational": 3,
    "theoretical": 2,
    "expert-opinion": 1,
}


@dataclass
class ExternalPaper:
    title: str
    year: int | None
    journal: str
    doi: str | None
    pmid: str | None
    abstract: str
    study_type: str
    url: str
    evidence_strength: str
    source: str
    authors: list[str] = field(default_factory=list)


def evidence_for_type(study_type: str) -> str:
    if study_type in {"meta-analysis", "systematic-review"}:
        return "high"
    if study_type in {"rct", "longitudinal", "experimental"}:
        return "moderate"
    if study_type in {"observational", "correlational"}:
        return "limited"
    return "speculative"


def classify_study_type(title: str, publication_types: list[str] | None = None) -> str:
    blob = f"{title} {' '.join(publication_types or [])}".lower()
    if "meta-analysis" in blob or "meta analysis" in blob:
        return "meta-analysis"
    if "systematic review" in blob:
        return "systematic-review"
    if "randomized" in blob or "randomised" in blob or "clinical trial" in blob:
        return "rct"
    if "longitudinal" in blob:
        return "longitudinal"
    if "review" in blob:
        return "systematic-review"
    return "observational"


_STOP = {
    "about",
    "after",
    "affect",
    "does",
    "doing",
    "from",
    "have",
    "into",
    "that",
    "them",
    "then",
    "this",
    "what",
    "when",
    "where",
    "which",
    "with",
    "your",
}


class ResearchRetriever:
    async def local(
        self, db: AsyncSession, query: str, filters: dict | None = None, limit: int = 12
    ) -> list[ResearchPaper]:
        stmt = select(ResearchPaper).where(ResearchPaper.review_status == "approved")
        stmt = stmt.where(or_(ResearchPaper.doi.is_not(None), ResearchPaper.pmid.is_not(None)))
        filters = filters or {}
        if filters.get("study_type"):
            stmt = stmt.where(ResearchPaper.study_type == filters["study_type"])
        if filters.get("recent"):
            stmt = stmt.where(ResearchPaper.year >= 2015)
        papers = list((await db.scalars(stmt)).all())
        tokens = {t for t in re.findall(r"[a-zA-Z]{4,}", (query or "").lower())} - _STOP
        if tokens:
            scored: list[tuple[int, ResearchPaper]] = []
            for paper in papers:
                hay = f"{paper.title} {paper.abstract or ''} {paper.findings or ''}".lower()
                hits = sum(1 for token in tokens if token in hay)
                if hits:
                    scored.append((hits, paper))
            scored.sort(key=lambda item: (item[0], STUDY_RANK.get(item[1].study_type, 0)), reverse=True)
            papers = [paper for _, paper in scored]
        else:
            papers.sort(key=lambda p: STUDY_RANK.get(p.study_type, 0), reverse=True)
        return papers[:limit]

    async def pubmed(self, query: str, limit: int = 8) -> list[ExternalPaper]:
        settings = get_settings()
        params = {
            "db": "pubmed",
            "term": query,
            "retmode": "json",
            "retmax": str(limit),
            "sort": "relevance",
        }
        if settings.ncbi_api_key:
            params["api_key"] = settings.ncbi_api_key
        if settings.ncbi_email:
            params["email"] = settings.ncbi_email
        try:
            async with httpx.AsyncClient(timeout=20.0) as client:
                search = await client.get(
                    "https://eutils.ncbi.nlm.nih.gov/entrez/eutils/esearch.fcgi",
                    params=params,
                )
                search.raise_for_status()
                ids = search.json().get("esearchresult", {}).get("idlist", [])
                if not ids:
                    return []
                summary = await client.get(
                    "https://eutils.ncbi.nlm.nih.gov/entrez/eutils/esummary.fcgi",
                    params={
                        "db": "pubmed",
                        "id": ",".join(ids),
                        "retmode": "json",
                        **({"api_key": settings.ncbi_api_key} if settings.ncbi_api_key else {}),
                    },
                )
                summary.raise_for_status()
                result = summary.json().get("result", {})
                papers: list[ExternalPaper] = []
                for pmid in ids:
                    row = result.get(pmid) or {}
                    article_ids = {item.get("idtype"): item.get("value") for item in row.get("articleids", [])}
                    doi = article_ids.get("doi")
                    title = row.get("title") or ""
                    pub_types = row.get("pubtype") or []
                    study_type = classify_study_type(title, pub_types)
                    year_raw = (row.get("pubdate") or "")[:4]
                    year = int(year_raw) if year_raw.isdigit() else None
                    papers.append(
                        ExternalPaper(
                            title=title.rstrip("."),
                            year=year,
                            journal=row.get("fulljournalname") or row.get("source") or "",
                            doi=doi,
                            pmid=pmid,
                            abstract="",
                            study_type=study_type,
                            url=f"https://pubmed.ncbi.nlm.nih.gov/{pmid}/",
                            evidence_strength=evidence_for_type(study_type),
                            source="pubmed",
                            authors=[a.get("name", "") for a in (row.get("authors") or [])[:8]],
                        )
                    )
                return [p for p in papers if p.pmid or p.doi]
        except Exception as exc:  # noqa: BLE001
            log.warning("pubmed_failed", error=str(exc)[:200])
            return []
