from __future__ import annotations

from app.agents.context import ContextExtractor
from app.agents.intent import IntentAnalyzer
from app.agents.patterns import PsychologicalPatternAnalyzer
from app.ai.parse import extract_json
from app.ai.router import LLMRouter
from app.services.prompts import load_prompt


def _template_chain(text: str) -> dict:
    intent = IntentAnalyzer().analyze(text)
    extracted = ContextExtractor().extract(text)
    ctx = PsychologicalPatternAnalyzer().analyze(text, extracted, intent, [])

    nodes = [
        {
            "id": "trigger",
            "title": "Trigger",
            "body": extracted.triggers[0] if extracted.triggers else "A cue, unfinished task, message, memory, or bodily signal arrives.",
            "systems": ["sensation", "salience"],
            "confidence": "moderate",
        },
        {
            "id": "prediction",
            "title": "Prediction",
            "body": "The mind generates a forecast: what this cue might mean and what it might cost.",
            "systems": ["predictive processing", "prior experience"],
            "confidence": "moderate",
        },
        {
            "id": "interpretation",
            "title": "Threat or cost interpretation",
            "body": extracted.thoughts[0] if extracted.thoughts else "The forecast is treated as important enough to interrupt other goals.",
            "systems": ["appraisal", "social cognition"],
            "confidence": "limited",
        },
        {
            "id": "physiology",
            "title": "Physiological response",
            "body": "Autonomic and neuroendocrine systems may shift arousal — heart, gut, muscle, breath — without proving that a catastrophe is underway.",
            "systems": ["autonomic nervous system", "HPA axis"],
            "confidence": "moderate",
        },
        {
            "id": "emotion",
            "title": "Emotion",
            "body": ", ".join(extracted.emotions) if extracted.emotions else "Affect colors the prediction and makes it feel like data.",
            "systems": ["distributed emotion networks", "interoception"],
            "confidence": "moderate",
        },
        {
            "id": "behavior",
            "title": "Behavior",
            "body": ", ".join(extracted.behaviors) if extracted.behaviors else "Avoid, check, delay, seek relief, or mentally replay.",
            "systems": ["action selection", "habit"],
            "confidence": "moderate",
        },
        {
            "id": "short",
            "title": "Short-term consequence",
            "body": "Discomfort often drops, or a small reward arrives. That drop is a powerful teacher.",
            "systems": ["negative reinforcement", "reward prediction"],
            "confidence": "high",
        },
        {
            "id": "long",
            "title": "Long-term reinforcement",
            "body": "The brain has more evidence that the cue was dangerous or that relief required that same move. The loop is easier to start next time.",
            "systems": ["learning", "memory"],
            "confidence": "moderate",
        },
    ]
    return {
        "input": text,
        "topic": intent.topic,
        "disclaimer": "This is a general model of possible loops, not a scan or diagnosis.",
        "nodes": nodes,
        "interrupt": {
            "at": "behavior",
            "idea": "The most reliable interruption is usually not 'think harder' — it is changing the first action that buys relief, long enough for the prediction to be tested.",
        },
        "concepts": ctx.concept_slugs,
        "evidence_level": ctx.evidence_level,
    }


def build_chain(text: str) -> dict:
    return _template_chain(text)


async def build_chain_async(text: str) -> dict:
    base = _template_chain(text)
    router = LLMRouter()
    if not router.available:
        return base
    raw = await router.complete(
        "reasoning",
        [
            {"role": "system", "content": load_prompt("explain-brain/system.md")},
            {
                "role": "user",
                "content": (
                    "Describe this experience as a mechanism chain. "
                    "Return JSON: {nodes:[{id,title,body,systems,confidence}], interrupt:{at,idea}, evidence_level}. "
                    "ids should follow trigger, prediction, interpretation, physiology, emotion, behavior, short, long when they apply. "
                    f"Experience: {text}"
                ),
            },
        ],
        json_mode=bool(router.provider() and router.provider().json_mode),
        max_tokens=1600,
    )
    parsed = extract_json(raw) if raw else None
    if not parsed or not isinstance(parsed.get("nodes"), list):
        return base
    nodes = []
    for item in parsed["nodes"][:8]:
        if not isinstance(item, dict) or not item.get("title") or not item.get("body"):
            continue
        nodes.append(
            {
                "id": item.get("id") or item["title"].lower().replace(" ", "-"),
                "title": item["title"],
                "body": item["body"],
                "systems": item.get("systems") or [],
                "confidence": item.get("confidence") or "moderate",
            }
        )
    if len(nodes) >= 4:
        base["nodes"] = nodes
    if isinstance(parsed.get("interrupt"), dict) and parsed["interrupt"].get("idea"):
        base["interrupt"] = {
            "at": parsed["interrupt"].get("at") or "behavior",
            "idea": parsed["interrupt"]["idea"],
        }
    if parsed.get("evidence_level"):
        base["evidence_level"] = parsed["evidence_level"]
    return base
