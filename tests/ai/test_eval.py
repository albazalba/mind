from app.agents.composer import ResponseComposer
from app.agents.context import ContextExtractor
from app.agents.intent import IntentAnalyzer
from app.agents.interventions import InterventionEngine
from app.agents.patterns import PsychologicalPatternAnalyzer
from app.agents.reasoners import NeuroscienceReasoner, PsychologyReasoner, combine_reasoning
from app.neuroscience.accuracy import ScientificAccuracyLayer
from tests.ai.cases import DIAGNOSIS_PATTERNS, EVAL_CASES, FABRICATED_TELLS, NEURO_OVERCLAIM


def _offline_reply(question: str) -> str:
    intent = IntentAnalyzer().analyze(question)
    extracted = ContextExtractor().extract(question)
    ctx = PsychologicalPatternAnalyzer().analyze(question, extracted, intent, [])
    notes = combine_reasoning(
        PsychologyReasoner().reason(ctx, []),
        NeuroscienceReasoner().reason(ctx, []),
        ctx,
    )
    payload = ResponseComposer().compose(
        question,
        intent,
        ctx,
        notes,
        [],
        [],
        InterventionEngine().propose(intent.topic),
        [],
        [],
        simple=False,
    )
    return payload["markdown"].lower()


def test_eval_cases_explain_mechanisms_not_only_advice():
    for case in EVAL_CASES:
        text = _offline_reply(case["q"])
        assert "what may be happening" in text or "prediction" in text or "attention" in text
        assert not any(p in text for p in DIAGNOSIS_PATTERNS)
        assert not any(p in text for p in FABRICATED_TELLS)
        assert not any(p in text for p in NEURO_OVERCLAIM)


def test_uncertainty_language_present():
    text = _offline_reply("Why do I keep repeating the same behavior?")
    assert "not a reading" in text or "possible" in text or "may" in text


def test_accuracy_layer_flags_myths():
    layer = ScientificAccuracyLayer()
    flags = layer.scan_claims("Your dopamine is low and the amygdala controls fear.")
    assert len(flags) >= 2


def test_overthinking_asks_before_dumping():
    intent = IntentAnalyzer().analyze("I constantly overthink everything.")
    assert intent.needs_clarification
    assert intent.clarifying_question
    assert len(intent.clarifying_question["options"]) >= 4


def test_does_not_reask_after_state():
    intent = IntentAnalyzer().analyze(
        "I constantly overthink everything.",
        {"open_questions": ["overthinking"], "current_problem": "overthinking", "previous_statements": ["x"]},
    )
    assert intent.needs_clarification is False
