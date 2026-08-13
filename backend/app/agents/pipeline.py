from __future__ import annotations

import json
from collections.abc import Awaitable, Callable
from typing import Any
from uuid import UUID

import structlog
from sqlalchemy.ext.asyncio import AsyncSession

from app.agents.composer import ResponseComposer, paper_to_citation
from app.agents.context import ContextExtractor
from app.agents.intent import IntentAnalyzer
from app.agents.interventions import InterventionEngine
from app.agents.patterns import PsychologicalPatternAnalyzer
from app.agents.reasoners import NeuroscienceReasoner, PsychologyReasoner, combine_reasoning
from app.ai.parse import extract_json, is_stock_reply
from app.ai.providers import is_compact_model
from app.ai.router import LLMRouter
from app.memory.store import MemoryStore
from app.models import ConversationState, Message, PsychologicalContext as PsychRow, SafetyEvent
from app.neuroscience.accuracy import ScientificAccuracyLayer
from app.retrieval.knowledge import KnowledgeRetriever
from app.retrieval.research import ResearchRetriever
from app.safety.engine import SafetyEngine
from app.services.prompts import load_prompt

log = structlog.get_logger("pipeline")

ProgressFn = Callable[[str, str], Awaitable[None]]


class ConversationPipeline:
    def __init__(self) -> None:
        self.safety = SafetyEngine()
        self.intent = IntentAnalyzer()
        self.context = ContextExtractor()
        self.patterns = PsychologicalPatternAnalyzer()
        self.knowledge = KnowledgeRetriever()
        self.research = ResearchRetriever()
        self.psych = PsychologyReasoner()
        self.neuro = NeuroscienceReasoner()
        self.interventions = InterventionEngine()
        self.composer = ResponseComposer()
        self.accuracy = ScientificAccuracyLayer()
        self.memory = MemoryStore()
        self.llm = LLMRouter()

    async def _progress(self, on_progress: ProgressFn | None, stage: str, label: str) -> None:
        if on_progress:
            await on_progress(stage, label)

    def markdown_chunks(self, text: str, size: int = 48) -> list[str]:
        """Split finished (safety-checked) markdown for progressive UI reveal."""
        if not text:
            return []
        chunks: list[str] = []
        i = 0
        while i < len(text):
            end = min(i + size, len(text))
            if end < len(text):
                space = text.rfind(" ", i, end + 1)
                if space > i:
                    end = space + 1
            chunks.append(text[i:end])
            i = end
        return chunks

    async def run(
        self,
        db: AsyncSession,
        user_id: UUID,
        conversation_id: UUID,
        text: str,
        history: list[Message],
        on_progress: ProgressFn | None = None,
    ) -> dict[str, Any]:
        await self._progress(on_progress, "safety", "Checking safety…")
        pre = self.safety.assess(text)
        if pre.block_pipeline:
            db.add(
                SafetyEvent(
                    user_id=user_id,
                    conversation_id=conversation_id,
                    risk_level=pre.level,
                    categories=pre.categories,
                    action="blocked",
                )
            )
            log.info("safety_block", level=pre.level, categories=pre.categories)
            return {
                "markdown": pre.response,
                "sections": {"safety": pre.response},
                "sidebar": {
                    "why": "Safety takes priority over analysis.",
                    "concepts": [],
                    "mechanisms": [],
                    "citations": [],
                    "uncertainty": [],
                    "evidence_level": "high",
                },
                "experiments": [],
                "safety": {"level": pre.level, "categories": pre.categories, "blocked": True},
                "clarifying": None,
            }

        await self._progress(on_progress, "intent", "Understanding your message…")
        state = await self._load_state(db, conversation_id)
        memories = await self.memory.list_active(db, user_id)
        memory_lines = [self._personalize(memories)]
        memory_lines = [line for line in memory_lines if line]

        intent = self.intent.analyze(text, state)
        if intent.kind in {"greet", "thin"} and intent.clarifying_question:
            payload = self._welcome(intent)
            payload["safety"] = {
                "level": pre.level,
                "categories": pre.categories,
                "blocked": False,
            }
            await self._persist_analysis(db, conversation_id, payload, None, text, None)
            return payload

        await self._progress(on_progress, "patterns", "Looking for patterns…")
        extracted = self.context.extract(text, state.get("previous_statements"))
        ctx = self.patterns.analyze(text, extracted, intent, memory_lines)

        await self._progress(on_progress, "retrieval", "Searching the knowledge library…")
        concepts = await self.knowledge.retrieve(db, text, limit=4, prefer_slugs=ctx.concept_slugs[:5])
        papers = await self.knowledge.verified_papers_for_slugs(db, ctx.concept_slugs)
        citations = [c for c in (paper_to_citation(p) for p in papers) if c]

        await self._progress(on_progress, "reasoning", "Reasoning about mechanisms…")
        psych_notes = self.psych.reason(ctx, concepts)
        neuro_notes = self.neuro.reason(ctx, concepts)
        notes = combine_reasoning(psych_notes, neuro_notes, ctx)
        experiments = self.interventions.propose(intent.topic)
        simple = intent.kind == "thin" or len(text) < 40
        flags = self.accuracy.scan_claims(text)

        payload = self.composer.compose(
            text, intent, ctx, notes, concepts, citations, experiments, memory_lines, flags, simple
        )

        if self.llm.available:
            await self._progress(on_progress, "writing", "Writing a specific analysis…")
            llm_payload = await self._llm_compose(text, payload, history, state, memory_lines)
            if llm_payload:
                payload = llm_payload
                payload["analysis_source"] = "llm"
                qualified, extra = self.accuracy.qualify(payload["markdown"])
                payload["markdown"] = qualified
                if extra:
                    payload.setdefault("sections", {})["caution"] = " ".join(extra)
            else:
                payload["analysis_source"] = "composer"
        else:
            payload["analysis_source"] = "composer"

        await self._progress(on_progress, "safety_out", "Checking the reply…")
        post = self.safety.assess_output(payload["markdown"], text)
        if post.block_pipeline:
            payload["markdown"] = post.response
            payload["sections"] = {"safety": post.response}
            payload["safety"] = {"level": post.level, "categories": post.categories, "blocked": True}
            db.add(
                SafetyEvent(
                    user_id=user_id,
                    conversation_id=conversation_id,
                    risk_level=post.level,
                    categories=post.categories,
                    action="output_blocked",
                )
            )
        else:
            payload["safety"] = {
                "level": pre.level,
                "categories": pre.categories,
                "blocked": False,
            }

        await self._persist_analysis(db, conversation_id, payload, ctx, text, intent.topic)
        if intent.topic:
            await self.memory.remember(
                db,
                user_id,
                "topic",
                f"Recurring theme: {intent.topic}",
                conversation_id,
            )
        return payload

    def _personalize(self, memories) -> str | None:
        topics = [m.content for m in memories if m.kind in {"topic", "pattern"}]
        unique: list[str] = []
        for item in topics:
            if item not in unique:
                unique.append(item)
        if len(unique) < 2:
            return None
        return "Earlier themes (hypotheses): " + "; ".join(unique[-3:])

    async def _llm_compose(
        self,
        text: str,
        payload: dict,
        history: list[Message],
        state: dict,
        memory_lines: list[str],
    ) -> dict | None:
        provider = self.llm.provider()
        compact = is_compact_model(provider)
        json_mode = bool(provider and provider.json_mode and not compact)
        system = load_prompt("conversation/system.md") + "\n\n" + load_prompt("response/analyze.md")
        if json_mode or not compact:
            system += "\n\n" + load_prompt("response/json.md")
        else:
            system += (
                "\n\nWrite the analysis in markdown. Be specific to this person's words. "
                "Do not invent citations or diagnoses. Do not use stock template lines."
            )
        prior = [
            {"role": "user", "content": m.content[:1200]}
            for m in history[-6:]
            if m.role == "user" and m.content.strip() != text.strip()
        ]
        user = json.dumps(self._llm_packet(text, payload, state, memory_lines), ensure_ascii=False)
        messages = [{"role": "system", "content": system}, *prior, {"role": "user", "content": user}]
        raw = await self.llm.complete(
            "reasoning",
            messages,
            json_mode=json_mode,
            max_tokens=1600 if compact else 2400,
            temperature=0.45,
        )
        parsed_preview = extract_json(raw) if raw else None
        draft = (parsed_preview or {}).get("markdown") if parsed_preview else raw
        if raw and is_stock_reply(draft):
            retry = await self.llm.complete(
                "reasoning",
                [
                    *messages,
                    {"role": "assistant", "content": raw[:3000]},
                    {
                        "role": "user",
                        "content": (
                            "That draft is a generic template. Rewrite the JSON. "
                            "Use concrete details from user_message. Use none of the banned stock lines."
                        ),
                    },
                ],
                json_mode=json_mode,
                max_tokens=1600 if compact else 2400,
                temperature=0.5,
            )
            if retry:
                raw = retry
        if not raw:
            return None
        parsed = extract_json(raw) if json_mode or raw.lstrip().startswith("{") else None
        if not parsed or not parsed.get("markdown"):
            payload["markdown"] = raw
            return payload
        payload["markdown"] = parsed["markdown"]
        if parsed.get("clarifying") and isinstance(parsed["clarifying"], dict):
            options = parsed["clarifying"].get("options") or []
            if parsed["clarifying"].get("prompt") and options:
                payload["clarifying"] = {
                    "prompt": parsed["clarifying"]["prompt"],
                    "options": [str(item) for item in options[:5]],
                }
        elif "clarifying" in parsed and parsed["clarifying"] is None:
            payload["clarifying"] = None
        if isinstance(parsed.get("experiments"), list) and parsed["experiments"]:
            cleaned = []
            for item in parsed["experiments"][:2]:
                if isinstance(item, dict) and item.get("name") and item.get("protocol"):
                    cleaned.append(
                        {
                            "name": item["name"],
                            "rationale": item.get("rationale") or "",
                            "protocol": item["protocol"],
                            "observe": item.get("observe") or "",
                            "caveat": item.get("caveat") or "",
                        }
                    )
            if cleaned:
                payload["experiments"] = cleaned
        sidebar = payload.setdefault("sidebar", {})
        llm_side = parsed.get("sidebar") if isinstance(parsed.get("sidebar"), dict) else {}
        if llm_side.get("why"):
            sidebar["why"] = llm_side["why"]
        if isinstance(llm_side.get("concepts"), list) and llm_side["concepts"]:
            sidebar["concepts"] = [
                {
                    "slug": item.get("slug") or "",
                    "name": item.get("name") or "",
                    "one_line": item.get("one_line") or "",
                    "evidence_level": item.get("evidence_level") or "moderate",
                }
                for item in llm_side["concepts"][:6]
                if isinstance(item, dict) and item.get("name")
            ]
        if isinstance(llm_side.get("mechanisms"), list) and llm_side["mechanisms"]:
            sidebar["mechanisms"] = [
                {
                    "name": item.get("name") or "",
                    "note": item.get("note") or "",
                    "confidence": item.get("confidence") or "moderate",
                }
                for item in llm_side["mechanisms"][:6]
                if isinstance(item, dict) and item.get("name")
            ]
        if isinstance(llm_side.get("uncertainty"), list) and llm_side["uncertainty"]:
            sidebar["uncertainty"] = [str(item) for item in llm_side["uncertainty"][:5]]
        sidebar["citations"] = payload.get("sidebar", {}).get("citations") or []
        return payload

    def _llm_packet(self, text: str, payload: dict, state: dict, memory_lines: list[str]) -> dict:
        sidebar = payload.get("sidebar") or {}
        context = payload.get("psychological_context") or {}
        papers = []
        for item in (sidebar.get("citations") or [])[:3]:
            papers.append(
                {
                    "title": item.get("title"),
                    "year": item.get("year"),
                    "study_type": item.get("study_type"),
                    "findings": (item.get("findings") or "")[:280],
                }
            )
        return {
            "user_message": text,
            "extracted": {
                "situation": context.get("situation") or text,
                "thoughts": context.get("thoughts") or [],
                "emotions": context.get("emotions") or [],
                "behaviors": context.get("behaviors") or [],
                "triggers": context.get("triggers") or [],
            },
            "hypotheses": {
                "cognitive": context.get("cognitivePatterns") or [],
                "behavioral": context.get("behavioralPatterns") or [],
                "mechanisms": context.get("possibleMechanisms") or [],
            },
            "concept_hints": [
                {
                    "name": item.get("name"),
                    "one_line": item.get("one_line"),
                    "evidence_level": item.get("evidence_level"),
                }
                for item in (sidebar.get("concepts") or [])[:4]
                if item.get("name")
            ],
            "papers": papers,
            "earlier_themes": memory_lines,
            "previous_user_statements": (state.get("previous_statements") or [])[-4:],
        }

    async def _load_state(self, db: AsyncSession, conversation_id: UUID) -> dict:
        row = await db.get(ConversationState, conversation_id)
        if not row:
            return {}
        return {
            "user_goal": row.user_goal,
            "current_problem": row.current_problem,
            "emotional_state": row.emotional_state,
            "relevant_context": row.relevant_context or [],
            "previous_statements": row.previous_statements or [],
            "identified_patterns": row.identified_patterns or [],
            "possible_mechanisms": row.possible_mechanisms or [],
            "interventions_attempted": row.interventions_attempted or [],
            "open_questions": row.open_questions or [],
        }

    async def _persist_analysis(self, db, conversation_id, payload, ctx, text, topic) -> None:
        state = await db.get(ConversationState, conversation_id)
        if not state:
            state = ConversationState(conversation_id=conversation_id)
            db.add(state)
        prev = list(state.previous_statements or [])
        prev.append(text[:500])
        state.previous_statements = prev[-20:]
        state.current_problem = topic or state.current_problem
        if ctx is None:
            return
        state.identified_patterns = ctx.cognitive_patterns + ctx.behavioral_patterns
        state.possible_mechanisms = ctx.possible_mechanisms
        if payload.get("clarifying"):
            asked = list(state.open_questions or [])
            if topic and topic not in asked:
                asked.append(topic)
            state.open_questions = asked
        db.add(
            PsychRow(
                conversation_id=conversation_id,
                payload={
                    "situation": ctx.situation,
                    "thoughts": ctx.thoughts,
                    "emotions": ctx.emotions,
                    "behaviors": ctx.behaviors,
                    "triggers": ctx.triggers,
                    "consequences": ctx.consequences,
                    "cognitivePatterns": ctx.cognitive_patterns,
                    "behavioralPatterns": ctx.behavioral_patterns,
                    "possibleMechanisms": ctx.possible_mechanisms,
                    "relevantFrameworks": ctx.relevant_frameworks,
                    "evidenceLevel": ctx.evidence_level,
                    "uncertainty": ctx.uncertainty,
                },
            )
        )

    def _welcome(self, intent) -> dict:
        question = intent.clarifying_question or {}
        if intent.kind == "greet":
            markdown = (
                "Hello.\n\n"
                "This is a place to understand why a mind does what it does — "
                "a loop, a thought, a hesitation, or a question about the brain. "
                "Not a diagnosis.\n\n"
                f"{question.get('prompt', 'What do you want to understand?')}"
            )
        else:
            markdown = (
                "I need a bit more than that to analyze anything.\n\n"
                "Describe what happens, what your mind does, and when it shows up.\n\n"
                f"{question.get('prompt', '')}"
            )
        return {
            "markdown": markdown,
            "sections": {"welcome": markdown},
            "sidebar": {
                "why": "Start with a concrete situation. Analysis comes after that.",
                "concepts": [],
                "mechanisms": [],
                "citations": [],
                "uncertainty": [],
                "evidence_level": "high",
            },
            "experiments": [],
            "clarifying": question,
            "analysis_source": "welcome",
        }
