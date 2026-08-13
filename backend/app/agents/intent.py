from __future__ import annotations

import re
from dataclasses import dataclass

GREET_RE = re.compile(
    r"^(?:h+i+|h+e+y+|h+e+l+o+|yo+|sup|hola|hiya|good\s+(?:morning|afternoon|evening)|thanks|thank you)[\s!.?,]*$",
    re.I,
)

OPENERS = {
    "prompt": "What do you want to understand?",
    "options": [
        "A loop I keep repeating",
        "A thought I cannot put down",
        "Why my mind does this in a specific situation",
        "A question about the brain or psychology",
    ],
}

THIN_PROMPT = {
    "prompt": "Give me the situation in a few sentences — what happens, and what your mind does.",
    "options": [
        "I keep doing something I do not intend",
        "A thought will not let go",
        "I freeze, avoid, or delay",
        "I want to understand a brain or psychology question",
    ],
}

CLARIFIERS = {
    "overthinking": {
        "prompt": "Let's understand what kind of overthinking this is. When it happens, is it mostly:",
        "options": [
            "Replaying things that already happened",
            "Predicting things that might happen",
            "Making decisions and fearing the wrong choice",
            "Thinking about how other people perceive you",
        ],
    },
    "anxiety": {
        "prompt": "To understand the anxiety more precisely: when it shows up, is it closest to:",
        "options": [
            "A body-first surge (heart, stomach, breath) with a vague threat",
            "A specific feared outcome you can name",
            "Anticipation before a performance, message, or evaluation",
            "A lingering unease after social interaction",
        ],
    },
    "motivation": {
        "prompt": "When motivation drops, which is closer:",
        "options": [
            "You care about the outcome but cannot start",
            "The goal itself has gone flat or meaningless",
            "You start, then abandon when it is imperfect",
            "You only move when a deadline or shame arrives",
        ],
    },
}


@dataclass
class Intent:
    kind: str
    topic: str | None
    needs_clarification: bool
    clarifying_question: dict | None
    confidence: str


class IntentAnalyzer:
    def analyze(self, text: str, state: dict | None = None) -> Intent:
        lowered = text.lower()
        state = state or {}
        asked = set(state.get("open_questions") or [])

        stripped = text.strip()
        prior = state.get("previous_statements") or []
        ongoing = bool(state.get("current_problem") or len(prior) >= 1)

        if GREET_RE.match(stripped):
            return Intent("greet", None, True, OPENERS, "high")
        if len(stripped) < 12 and not re.search(r"[?]", stripped) and not ongoing:
            return Intent("thin", None, True, THIN_PROMPT, "low")

        topic = None
        kind = "explore"
        if re.search(r"\bwhy (do|does|am|is|can't|cant)\b", lowered):
            kind = "why"
        elif re.search(r"\b(help me|what should|how do i|how can i)\b", lowered):
            kind = "help"
        elif re.search(r"\b(research|study|meta-analysis|evidence)\b", lowered):
            kind = "research"

        mapping = [
            ("overthinking", r"overthink|ruminat|can't stop thinking|cant stop thinking|replay"),
            (
                "procrastination",
                r"procrastin|keep opening|scroll|instagram|tiktok|can't start|cant start|avoid (the )?task|instead of (studying|working|writing)",
            ),
            ("habit", r"keep checking|check(ing)? my phone|unlock my phone|pick up my phone"),
            ("anxiety", r"anxi|panic|worried|nervous|on edge"),
            ("motivation", r"motivat|no drive|don't care|dont care|apathet"),
            ("attention", r"can't focus|cant focus|distract|attention|adhd|sit down to"),
            ("sleep", r"\bsleep|insomnia|wake up anxious|tired"),
            ("relationships", r"ex\b|reject|abandon|attach|relationship|hurt me"),
            ("anger", r"anger|angry|rage|irritab"),
            ("habit", r"habit|addict|compuls|keep repeating"),
            ("emotion", r"numb|empty|overwhelm|sad|shame"),
        ]
        for name, pattern in mapping:
            if re.search(pattern, lowered):
                topic = name
                break

        clarifier = None
        needs = False
        vague = kind != "why" and kind != "research" and len(text) < 90
        if topic in CLARIFIERS and topic not in asked and vague:
            if not state.get("current_problem") or len((state.get("previous_statements") or [])) < 1:
                clarifier = CLARIFIERS[topic]
                needs = True

        return Intent(kind, topic, needs, clarifier, "moderate" if topic else "low")
