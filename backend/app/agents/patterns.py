from __future__ import annotations

from dataclasses import dataclass, field

from app.agents.context import ExtractedContext
from app.agents.intent import Intent


@dataclass
class PsychologicalContext:
    situation: str
    thoughts: list[str]
    emotions: list[str]
    behaviors: list[str]
    triggers: list[str]
    consequences: list[str]
    cognitive_patterns: list[str]
    behavioral_patterns: list[str]
    possible_mechanisms: list[str]
    relevant_frameworks: list[str]
    evidence_level: str
    uncertainty: list[str]
    concept_slugs: list[str] = field(default_factory=list)


TOPIC_MAP = {
    "overthinking": {
        "cognitive": ["repetitive negative thinking", "intolerance of uncertainty"],
        "behavioral": ["mental checking", "analysis as safety behavior"],
        "mechanisms": ["attentional capture by unresolved prediction error", "reduced cognitive control under load"],
        "frameworks": ["CBT", "ACT", "metacognitive approaches"],
        "concepts": ["rumination", "worry", "attention", "cognitive-control", "predictive-processing"],
        "evidence": "high",
    },
    "procrastination": {
        "cognitive": ["present bias", "high perceived effort", "perfectionistic standards"],
        "behavioral": ["avoidance of aversive tasks", "immediate reward substitution"],
        "mechanisms": ["effort valuation vs delayed reward", "mood repair via short-term relief"],
        "frameworks": ["behavioral activation", "CBT", "motivational interviewing"],
        "concepts": ["procrastination", "reward", "habit-formation", "motivation", "executive-function"],
        "evidence": "moderate",
    },
    "anxiety": {
        "cognitive": ["threat interpretation", "probability overestimation"],
        "behavioral": ["avoidance", "reassurance seeking"],
        "mechanisms": ["predictive threat models", "autonomic arousal", "safety-behavior maintenance"],
        "frameworks": ["CBT", "exposure-based approaches", "ACT"],
        "concepts": ["anxiety", "fear", "stress", "interoception", "avoidance"],
        "evidence": "high",
    },
    "motivation": {
        "cognitive": ["reward devaluation", "learned helplessness-like expectancies"],
        "behavioral": ["reduced initiation", "reliance on external pressure"],
        "mechanisms": ["effort-reward computation", "fatigue and sleep effects on control"],
        "frameworks": ["behavioral activation", "motivational interviewing", "self-determination theory"],
        "concepts": ["motivation", "reward", "dopamine-myth", "sleep-and-the-brain"],
        "evidence": "moderate",
    },
    "attention": {
        "cognitive": ["goal neglect", "salience-driven capture"],
        "behavioral": ["task switching", "stimulus seeking"],
        "mechanisms": ["limited control resources", "novelty/reward cues outcompeting goals"],
        "frameworks": ["CBT", "behavioral design"],
        "concepts": ["attention", "executive-function", "habit-formation"],
        "evidence": "moderate",
    },
    "sleep": {
        "cognitive": ["pre-sleep cognitive arousal"],
        "behavioral": ["inconsistent sleep window", "clock watching"],
        "mechanisms": ["arousal systems vs sleep pressure", "memory and affect after deprivation"],
        "frameworks": ["CBT-I informed education", "behavioral"],
        "concepts": ["sleep-and-the-brain", "stress", "attention", "emotional-regulation"],
        "evidence": "high",
    },
    "relationships": {
        "cognitive": ["rejection sensitivity", "unresolved social prediction"],
        "behavioral": ["proximity seeking or withdrawal", "rumination about the other"],
        "mechanisms": ["social pain overlap with threat/salience", "attachment-related expectancy"],
        "frameworks": ["CBT", "compassion-focused", "attachment-informed education"],
        "concepts": ["social-cognition", "attachment", "rumination", "emotion"],
        "evidence": "moderate",
    },
    "anger": {
        "cognitive": ["hostile interpretation", "blocked-goal appraisal"],
        "behavioral": ["approach/aggression or suppression"],
        "mechanisms": ["threat + frustration + reduced regulation under load"],
        "frameworks": ["CBT", "DBT-informed emotion regulation"],
        "concepts": ["emotion", "emotional-regulation", "stress", "cognitive-control"],
        "evidence": "moderate",
    },
    "habit": {
        "cognitive": ["cue-triggered action", "weak goal competition"],
        "behavioral": ["repetition in stable context"],
        "mechanisms": ["context-response learning", "immediate reinforcement"],
        "frameworks": ["habit research", "behavioral"],
        "concepts": ["habit-formation", "reward", "learning"],
        "evidence": "high",
    },
    "emotion": {
        "cognitive": ["reduced granularity", "shutdown as regulation"],
        "behavioral": ["withdrawal", "flattening of pursuit"],
        "mechanisms": ["allostatic load", "avoidance of affect"],
        "frameworks": ["ACT", "behavioral activation", "compassion-focused"],
        "concepts": ["emotion", "emotional-regulation", "stress", "interoception"],
        "evidence": "limited",
    },
}


class PsychologicalPatternAnalyzer:
    def analyze(
        self,
        text: str,
        extracted: ExtractedContext,
        intent: Intent,
        memories: list[str],
    ) -> PsychologicalContext:
        spec = TOPIC_MAP.get(intent.topic or "", None)
        if not spec:
            spec = {
                "cognitive": ["meaning-making under uncertainty"],
                "behavioral": ["whatever currently reduces discomfort"],
                "mechanisms": ["prediction, attention, and reinforcement"],
                "frameworks": [],
                "concepts": ["predictive-processing", "emotion", "attention"],
                "evidence": "speculative",
            }
        consequences = []
        if extracted.behaviors:
            consequences.append("short-term relief or stimulation may be reinforcing the same move")
        uncertainty = [
            "This is a model of possible processes, not a reading of your particular brain.",
            "Many of these mechanisms are inferred from group research, not individual measurement.",
        ]
        if memories:
            uncertainty.append("Recurring themes from earlier conversations are treated as hypotheses you can correct.")
        return PsychologicalContext(
            situation=extracted.situation,
            thoughts=extracted.thoughts,
            emotions=extracted.emotions,
            behaviors=extracted.behaviors,
            triggers=extracted.triggers,
            consequences=consequences,
            cognitive_patterns=spec["cognitive"],
            behavioral_patterns=spec["behavioral"],
            possible_mechanisms=spec["mechanisms"],
            relevant_frameworks=spec["frameworks"],
            evidence_level=spec["evidence"],
            uncertainty=uncertainty,
            concept_slugs=spec["concepts"],
        )
