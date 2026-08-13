from __future__ import annotations

from typing import Any

from app.agents.intent import Intent
from app.agents.interventions import ExperimentIdea
from app.agents.patterns import PsychologicalContext
from app.agents.reasoners import ReasoningNotes
from app.retrieval.knowledge import RetrievedConcept


def paper_to_citation(paper: Any) -> dict[str, Any] | None:
    if not getattr(paper, "doi", None) and not getattr(paper, "pmid", None):
        return None
    url = paper.url
    if not url and paper.pmid:
        url = f"https://pubmed.ncbi.nlm.nih.gov/{paper.pmid}/"
    if not url and paper.doi:
        url = f"https://doi.org/{paper.doi}"
    return {
        "title": paper.title,
        "year": paper.year,
        "journal": paper.journal,
        "doi": paper.doi,
        "pmid": paper.pmid,
        "study_type": paper.study_type,
        "evidence_strength": paper.evidence_strength,
        "url": url,
        "findings": getattr(paper, "findings", "")[:400],
    }


class ResponseComposer:
    def compose(
        self,
        text: str,
        intent: Intent,
        ctx: PsychologicalContext,
        notes: ReasoningNotes,
        concepts: list[RetrievedConcept],
        citations: list[dict[str, Any]],
        experiments: list[ExperimentIdea],
        memories: list[str],
        accuracy_flags: list[str],
        simple: bool,
    ) -> dict[str, Any]:
        if intent.needs_clarification and intent.clarifying_question:
            q = intent.clarifying_question
            options = "\n".join(f"{i}. {opt}" for i, opt in enumerate(q["options"], 1))
            body = (
                f"{q['prompt']}\n\n{options}\n\n"
                "You can answer with a number, or describe it in your own words. "
                "I will not assume a diagnosis either way."
            )
            return {
                "markdown": body,
                "sections": {"clarifying": body},
                "sidebar": self._sidebar(ctx, concepts, citations, notes),
                "experiments": [],
                "clarifying": q,
            }

        sections: dict[str, str] = {}
        sections["happening"] = self._happening(text, ctx, memories)
        if not simple:
            sections["psychology"] = self._psychology(notes, ctx)
            sections["neuroscience"] = self._neuroscience(notes)
            sections["loop"] = " ".join(notes.loop)
        if experiments:
            exp = experiments[0]
            sections["try"] = f"{exp.name}. {exp.protocol}"
            sections["observe"] = exp.observe
        if citations:
            lines = []
            for cite in citations[:4]:
                ident = cite.get("doi") or f"PMID {cite.get('pmid')}"
                lines.append(
                    f"- {cite['title']} ({cite.get('year') or 'n.d.'}). {cite.get('journal','')}. {ident}."
                )
            sections["evidence"] = (
                f"Evidence for the general mechanisms above is {ctx.evidence_level}. "
                "These sources are in the verified store; they are not a reading of you.\n\n"
                + "\n".join(lines)
            )
        if accuracy_flags:
            sections["caution"] = " ".join(accuracy_flags)

        markdown = self._to_markdown(sections, simple)
        return {
            "markdown": markdown,
            "sections": sections,
            "sidebar": self._sidebar(ctx, concepts, citations, notes),
            "experiments": [exp.__dict__ for exp in experiments],
            "clarifying": None,
            "psychological_context": {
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
        }

    def _happening(self, text: str, ctx: PsychologicalContext, memories: list[str]) -> str:
        lead = (
            "A useful way to read this is not as a failure of character, "
            "but as a learned arrangement of attention, prediction, and payoff."
        )
        if ctx.emotions and ctx.behaviors:
            lead += f" You are describing {', '.join(ctx.emotions)} alongside {', '.join(ctx.behaviors)}."
        if memories:
            lead += " " + memories[0]
        return lead

    def _psychology(self, notes: ReasoningNotes, ctx: PsychologicalContext) -> str:
        body = " ".join(notes.psychology[:3])
        if notes.frameworks_framed:
            body += " " + notes.frameworks_framed[0]
        return body

    def _neuroscience(self, notes: ReasoningNotes) -> str:
        return " ".join(notes.neuroscience[:4])

    def _to_markdown(self, sections: dict[str, str], simple: bool) -> str:
        titles = {
            "happening": "What may be happening",
            "psychology": "What psychology says",
            "neuroscience": "What neuroscience suggests",
            "loop": "Why the pattern can continue",
            "try": "What you can try",
            "observe": "What to observe",
            "evidence": "Evidence",
            "caution": "A note on certainty",
        }
        if simple:
            parts = [sections.get("happening", "")]
            if sections.get("try"):
                parts.append(sections["try"])
            return "\n\n".join(p for p in parts if p)
        blocks = []
        for key, title in titles.items():
            if sections.get(key):
                blocks.append(f"## {title}\n\n{sections[key]}")
        return "\n\n".join(blocks)

    def _sidebar(
        self,
        ctx: PsychologicalContext,
        concepts: list[RetrievedConcept],
        citations: list[dict[str, Any]],
        notes: ReasoningNotes,
    ) -> dict[str, Any]:
        return {
            "why": ctx.possible_mechanisms[0] if ctx.possible_mechanisms else "Multiple processes may be interacting.",
            "concepts": [
                {"slug": c.slug, "name": c.name, "one_line": c.definition, "evidence_level": c.evidence_level}
                for c in concepts[:6]
            ],
            "mechanisms": [
                {"name": m, "note": "Possible contributing process", "confidence": ctx.evidence_level}
                for m in ctx.possible_mechanisms
            ],
            "frameworks": notes.frameworks_framed,
            "citations": citations,
            "uncertainty": ctx.uncertainty,
            "evidence_level": ctx.evidence_level,
        }
