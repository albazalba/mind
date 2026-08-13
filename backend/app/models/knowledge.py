from __future__ import annotations

import uuid
from datetime import datetime
from typing import Optional

from sqlalchemy import DateTime, ForeignKey, Integer, String, Text, UniqueConstraint, func
from sqlalchemy.orm import Mapped, mapped_column

from app.database import Base
from app.db_types import JSONType, UUIDType


class Concept(Base):
    __tablename__ = "concepts"

    id: Mapped[uuid.UUID] = mapped_column(UUIDType, primary_key=True, default=uuid.uuid4)
    slug: Mapped[str] = mapped_column(String(160), unique=True, index=True)
    name: Mapped[str] = mapped_column(String(200))
    domain: Mapped[str] = mapped_column(String(40))
    definition: Mapped[str] = mapped_column(Text)
    explanation: Mapped[str] = mapped_column(Text)
    evidence_level: Mapped[str] = mapped_column(String(20), default="moderate")
    content: Mapped[str] = mapped_column(Text, default="")
    keywords: Mapped[list] = mapped_column(JSONType, default=list)
    faq: Mapped[list] = mapped_column(JSONType, default=list)
    published_at: Mapped[datetime] = mapped_column(DateTime(timezone=True), server_default=func.now())
    updated_at: Mapped[datetime] = mapped_column(DateTime(timezone=True), server_default=func.now())


class ConceptRelation(Base):
    __tablename__ = "concept_relations"
    __table_args__ = (UniqueConstraint("from_id", "to_id", "relation"),)

    id: Mapped[uuid.UUID] = mapped_column(UUIDType, primary_key=True, default=uuid.uuid4)
    from_id: Mapped[uuid.UUID] = mapped_column(ForeignKey("concepts.id", ondelete="CASCADE"), index=True)
    to_id: Mapped[uuid.UUID] = mapped_column(ForeignKey("concepts.id", ondelete="CASCADE"), index=True)
    relation: Mapped[str] = mapped_column(String(40))
    notes: Mapped[str] = mapped_column(Text, default="")


class TherapeuticFramework(Base):
    __tablename__ = "therapeutic_frameworks"

    id: Mapped[uuid.UUID] = mapped_column(UUIDType, primary_key=True, default=uuid.uuid4)
    slug: Mapped[str] = mapped_column(String(80), unique=True)
    name: Mapped[str] = mapped_column(String(160))
    description: Mapped[str] = mapped_column(Text)
    when_relevant: Mapped[str] = mapped_column(Text)
    caveats: Mapped[str] = mapped_column(Text)


class ResearchAuthor(Base):
    __tablename__ = "research_authors"

    id: Mapped[uuid.UUID] = mapped_column(UUIDType, primary_key=True, default=uuid.uuid4)
    name: Mapped[str] = mapped_column(String(200), unique=True)


class ResearchTopic(Base):
    __tablename__ = "research_topics"

    id: Mapped[uuid.UUID] = mapped_column(UUIDType, primary_key=True, default=uuid.uuid4)
    slug: Mapped[str] = mapped_column(String(120), unique=True)
    name: Mapped[str] = mapped_column(String(160))


class ResearchPaper(Base):
    __tablename__ = "research_papers"

    id: Mapped[uuid.UUID] = mapped_column(UUIDType, primary_key=True, default=uuid.uuid4)
    title: Mapped[str] = mapped_column(Text)
    year: Mapped[Optional[int]] = mapped_column(Integer, nullable=True)
    journal: Mapped[str] = mapped_column(String(300), default="")
    doi: Mapped[Optional[str]] = mapped_column(String(160), unique=True, nullable=True)
    pmid: Mapped[Optional[str]] = mapped_column(String(20), unique=True, nullable=True)
    abstract: Mapped[str] = mapped_column(Text, default="")
    study_type: Mapped[str] = mapped_column(String(40), default="theoretical")
    population: Mapped[str] = mapped_column(String(300), default="")
    sample_size: Mapped[Optional[int]] = mapped_column(Integer, nullable=True)
    findings: Mapped[str] = mapped_column(Text, default="")
    limitations: Mapped[str] = mapped_column(Text, default="")
    evidence_strength: Mapped[str] = mapped_column(String(20), default="moderate")
    url: Mapped[str] = mapped_column(Text, default="")
    review_status: Mapped[str] = mapped_column(String(20), default="approved")
    ingested_at: Mapped[datetime] = mapped_column(DateTime(timezone=True), server_default=func.now())


class PaperAuthor(Base):
    __tablename__ = "paper_authors"

    paper_id: Mapped[uuid.UUID] = mapped_column(
        ForeignKey("research_papers.id", ondelete="CASCADE"), primary_key=True
    )
    author_id: Mapped[uuid.UUID] = mapped_column(
        ForeignKey("research_authors.id", ondelete="CASCADE"), primary_key=True
    )
    position: Mapped[int] = mapped_column(Integer, default=0)


class PaperTopic(Base):
    __tablename__ = "paper_topics"

    paper_id: Mapped[uuid.UUID] = mapped_column(
        ForeignKey("research_papers.id", ondelete="CASCADE"), primary_key=True
    )
    topic_id: Mapped[uuid.UUID] = mapped_column(
        ForeignKey("research_topics.id", ondelete="CASCADE"), primary_key=True
    )


class KnowledgeChunk(Base):
    __tablename__ = "knowledge_chunks"

    id: Mapped[uuid.UUID] = mapped_column(UUIDType, primary_key=True, default=uuid.uuid4)
    paper_id: Mapped[Optional[uuid.UUID]] = mapped_column(
        ForeignKey("research_papers.id", ondelete="CASCADE"), nullable=True
    )
    concept_id: Mapped[Optional[uuid.UUID]] = mapped_column(
        ForeignKey("concepts.id", ondelete="CASCADE"), nullable=True
    )
    content: Mapped[str] = mapped_column(Text)
    source_kind: Mapped[str] = mapped_column(String(40), default="concept")
    embedding: Mapped[Optional[list]] = mapped_column(JSONType, nullable=True)


class EvidenceRating(Base):
    __tablename__ = "evidence_ratings"

    id: Mapped[uuid.UUID] = mapped_column(UUIDType, primary_key=True, default=uuid.uuid4)
    claim: Mapped[str] = mapped_column(Text)
    level: Mapped[str] = mapped_column(String(20))
    notes: Mapped[str] = mapped_column(Text, default="")
    concept_id: Mapped[Optional[uuid.UUID]] = mapped_column(
        ForeignKey("concepts.id", ondelete="SET NULL"), nullable=True
    )


class AccuracyRule(Base):
    __tablename__ = "accuracy_rules"

    id: Mapped[uuid.UUID] = mapped_column(UUIDType, primary_key=True, default=uuid.uuid4)
    pattern: Mapped[str] = mapped_column(String(240))
    kind: Mapped[str] = mapped_column(String(40))
    correction: Mapped[str] = mapped_column(Text)
