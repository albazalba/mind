from __future__ import annotations

import re
from dataclasses import dataclass, field


EMOTION_WORDS = {
    "anxious": "anxiety",
    "anxiety": "anxiety",
    "worried": "worry",
    "fear": "fear",
    "scared": "fear",
    "ashamed": "shame",
    "shame": "shame",
    "guilty": "guilt",
    "sad": "sadness",
    "empty": "emptiness",
    "numb": "numbness",
    "angry": "anger",
    "irritated": "irritability",
    "overwhelmed": "overwhelm",
    "lonely": "loneliness",
    "hopeless": "hopelessness",
    "tired": "fatigue",
    "stressed": "stress",
    "stress": "stress",
}

BEHAVIOR_WORDS = {
    "scroll": "scrolling",
    "instagram": "checking social media",
    "phone": "checking the phone",
    "avoid": "avoidance",
    "procrastinate": "delaying the task",
    "replay": "mental replay",
    "reread": "rereading",
    "check": "checking",
    "cancel": "cancelling",
    "stay in bed": "withdrawal",
}


@dataclass
class ExtractedContext:
    situation: str
    thoughts: list[str] = field(default_factory=list)
    emotions: list[str] = field(default_factory=list)
    behaviors: list[str] = field(default_factory=list)
    triggers: list[str] = field(default_factory=list)


class ContextExtractor:
    def extract(self, text: str, history: list[str] | None = None) -> ExtractedContext:
        lowered = text.lower()
        emotions = sorted({label for word, label in EMOTION_WORDS.items() if word in lowered})
        behaviors = sorted({label for word, label in BEHAVIOR_WORDS.items() if word in lowered})
        thoughts: list[str] = []
        if "i think" in lowered or "i feel like" in lowered or "what if" in lowered:
            thoughts.append(text.strip())
        triggers: list[str] = []
        for cue in ["before", "when", "after", "whenever"]:
            match = re.search(rf"{cue} ([^.,;]+)", lowered)
            if match:
                triggers.append(match.group(0))
        situation = text.strip()[:400]
        if history:
            situation = f"{history[-1][:160]} / {situation}" if history[-1] != text else situation
        return ExtractedContext(
            situation=situation,
            thoughts=thoughts[:4],
            emotions=emotions,
            behaviors=behaviors,
            triggers=triggers[:4],
        )
