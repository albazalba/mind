from __future__ import annotations

from app.ai.parse import extract_json
from app.ai.router import LLMRouter
from app.services.prompts import load_prompt


def explore_thought(thought: str, situation: str | None = None) -> dict:
    text = thought.strip()
    return {
        "situation": situation or "Not yet specified — the situation and the thought are easy to fuse.",
        "thought": text,
        "interpretation": "The thought is being treated as a report about the world rather than a hypothesis.",
        "evidence_for": [
            "You can probably recall moments that seem to fit.",
            "The emotional intensity makes the thought feel like evidence.",
        ],
        "evidence_against_or_missing": [
            "You likely do not have direct access to other people's private evaluations.",
            "Counterexamples are easier to discount than confirming ones.",
            "The situation itself has not been described in observable terms yet.",
        ],
        "alternatives": [
            "The situation is ambiguous, and the mind is filling gaps with a self-protective story.",
            "Some people may be neutral, busy, or occupied with their own evaluation fears.",
            "Past experiences of criticism are being used as a prior, which may or may not fit this moment.",
            "There may be a real skill gap or mismatch — which would be a problem to work, not a verdict on worth.",
        ],
        "emotion": "Often shame, anxiety, or a collapse in willingness to act.",
        "behavior": "Hide, over-prepare, seek reassurance, or avoid the next evaluative moment.",
        "outcome": "Short-term safety, longer-term strengthening of the same interpretation.",
        "next_question": None
        if situation
        else "What was the observable situation — time, place, what was said or done — before this thought arrived?",
        "disclaimer": "This is a thinking tool, not a verdict and not a diagnosis.",
    }


async def explore_thought_async(thought: str, situation: str | None = None) -> dict:
    base = explore_thought(thought, situation)
    router = LLMRouter()
    if not router.available:
        return base
    raw = await router.complete(
        "reasoning",
        [
            {"role": "system", "content": load_prompt("thought-explorer/system.md")},
            {
                "role": "user",
                "content": (
                    "Separate this sticky thought. Return JSON with keys: "
                    "situation, thought, interpretation, evidence_for, evidence_against_or_missing, "
                    "alternatives, emotion, behavior, outcome, next_question. "
                    f"Thought: {thought}\nSituation: {situation or '(not given)'}"
                ),
            },
        ],
        json_mode=bool(router.provider() and router.provider().json_mode),
        max_tokens=1400,
    )
    parsed = extract_json(raw) if raw else None
    if not parsed:
        return base
    for key in ("situation", "thought", "interpretation", "emotion", "behavior", "outcome"):
        if isinstance(parsed.get(key), str) and parsed[key].strip():
            base[key] = parsed[key].strip()
    for key in ("evidence_for", "evidence_against_or_missing", "alternatives"):
        if isinstance(parsed.get(key), list) and parsed[key]:
            base[key] = [str(item) for item in parsed[key][:6]]
    if "next_question" in parsed:
        base["next_question"] = parsed["next_question"]
    return base
