from __future__ import annotations

from dataclasses import dataclass

from app.agents.patterns import PsychologicalContext
from app.retrieval.knowledge import RetrievedConcept


@dataclass
class ReasoningNotes:
    psychology: list[str]
    neuroscience: list[str]
    loop: list[str]
    frameworks_framed: list[str]
    confidence: str


class PsychologyReasoner:
    def reason(self, ctx: PsychologicalContext, concepts: list[RetrievedConcept]) -> list[str]:
        notes = []
        if ctx.cognitive_patterns:
            notes.append(
                "Cognitive level: "
                + "; ".join(ctx.cognitive_patterns)
                + ". These are descriptions of process, not a diagnosis."
            )
        if ctx.behavioral_patterns:
            notes.append(
                "Behavioral level: "
                + "; ".join(ctx.behavioral_patterns)
                + ". Short-term relief often trains the next repetition."
            )
        if ctx.emotions:
            notes.append("Named affect in the current account: " + ", ".join(ctx.emotions) + ".")
        for concept in concepts:
            if concept.domain in {"psychology", "clinical", "behavioral"}:
                notes.append(f"{concept.name}: {concept.definition}")
        return notes[:8]


class NeuroscienceReasoner:
    def reason(self, ctx: PsychologicalContext, concepts: list[RetrievedConcept]) -> list[str]:
        notes = [
            "Several interacting systems may contribute. None of this is a measurement of your brain.",
        ]
        for mechanism in ctx.possible_mechanisms:
            notes.append(mechanism[0].upper() + mechanism[1:] + ".")
        for concept in concepts:
            if concept.domain in {"neuroscience", "brain"}:
                notes.append(f"{concept.name}: {concept.explanation[:280]}")
        notes.append(
            "Avoid mapping this onto a single region or a personal neurotransmitter level — those claims are not licensed by a conversation."
        )
        return notes[:8]


def combine_reasoning(psych: list[str], neuro: list[str], ctx: PsychologicalContext) -> ReasoningNotes:
    loop = [
        "A cue or unfinished question captures attention.",
        "An interpretation assigns threat, cost, or reward.",
        "The body and mind respond.",
        "A behavior reduces discomfort or supplies a quick reward.",
        "That reduction teaches the same sequence for next time.",
    ]
    framed = []
    for name in ctx.relevant_frameworks:
        framed.append(
            f"This pattern resembles problems often addressed in {name} because it involves "
            f"the link between interpretation, affect, and learned behavior — not because you 'have {name}'."
        )
    return ReasoningNotes(
        psychology=psych,
        neuroscience=neuro,
        loop=loop,
        frameworks_framed=framed,
        confidence=ctx.evidence_level,
    )
