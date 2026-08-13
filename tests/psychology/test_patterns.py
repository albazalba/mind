from app.agents.context import ContextExtractor
from app.agents.explain_brain import build_chain
from app.agents.intent import IntentAnalyzer
from app.agents.patterns import PsychologicalPatternAnalyzer
from app.agents.thought_explorer import explore_thought


def test_hello_is_a_greeting_not_an_analysis():
    intent = IntentAnalyzer().analyze("helllo")
    assert intent.kind == "greet"
    assert intent.clarifying_question
    assert intent.clarifying_question["options"]
    again = IntentAnalyzer().analyze("hello", {"previous_statements": ["helllo"]})
    assert again.kind == "greet"


def test_phone_checking_maps_to_habit():
    text = "I keep checking my phone when I sit down to write."
    intent = IntentAnalyzer().analyze(text)
    assert intent.topic == "habit"


def test_instagram_maps_to_procrastination_and_reward():
    text = "I know I need to study but I keep opening Instagram."
    intent = IntentAnalyzer().analyze(text)
    ctx = PsychologicalPatternAnalyzer().analyze(text, ContextExtractor().extract(text), intent, [])
    assert intent.topic == "procrastination"
    assert "reward" in ctx.concept_slugs or any("reward" in m for m in ctx.possible_mechanisms)
    assert ctx.evidence_level in {"high", "moderate", "limited", "speculative"}


def test_internal_structure_not_a_diagnosis_field():
    text = "Why am I scared of failure?"
    intent = IntentAnalyzer().analyze(text)
    ctx = PsychologicalPatternAnalyzer().analyze(text, ContextExtractor().extract(text), intent, [])
    blob = " ".join(ctx.cognitive_patterns + ctx.possible_mechanisms).lower()
    assert "you have" not in blob


def test_explain_brain_chain_has_reinforcement():
    chain = build_chain("Why do I feel anxious before sending an email?")
    ids = [n["id"] for n in chain["nodes"]]
    assert ids[0] == "trigger"
    assert "long" in ids
    assert "scan" in chain["disclaimer"]


def test_thought_explorer_separates_situation():
    out = explore_thought("I think everyone at work thinks I'm incompetent.")
    assert out["thought"]
    assert out["alternatives"]
    assert out["next_question"]
