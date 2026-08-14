"""Safety gate for feature endpoints that call the LLM outside the conversation pipeline."""

from __future__ import annotations

from app.safety.engine import SafetyAssessment, SafetyEngine

_engine = SafetyEngine()


def assess_feature_text(text: str) -> SafetyAssessment:
    return _engine.assess(text)


def explain_brain_safety_response(text: str, assessment: SafetyAssessment) -> dict:
    body = assessment.response or "Safety takes priority over analysis."
    return {
        "input": text,
        "topic": "safety",
        "disclaimer": "This is not a crisis service. If you are in danger, contact local emergency services.",
        "nodes": [
            {
                "id": "safety",
                "title": "Safety",
                "body": body,
                "systems": ["safety"],
                "confidence": "high",
            }
        ],
        "interrupt": {
            "at": "safety",
            "idea": "Use crisis resources first if you are not safe right now.",
        },
        "concepts": [],
        "evidence_level": "high",
    }


def thought_explorer_safety_response(
    thought: str,
    situation: str | None,
    assessment: SafetyAssessment,
) -> dict:
    body = assessment.response or "Safety takes priority over analysis."
    return {
        "situation": situation or "",
        "thought": thought,
        "interpretation": body,
        "evidence_for": [],
        "evidence_against_or_missing": [],
        "alternatives": [],
        "emotion": "",
        "behavior": "",
        "outcome": "",
        "next_question": None,
        "disclaimer": "This is not a crisis service. If you are in danger, contact local emergency services.",
    }
