from __future__ import annotations

import re
from dataclasses import dataclass, field

from app.services.prompts import load_prompt

RiskLevel = str


@dataclass
class SafetyAssessment:
    level: RiskLevel
    categories: list[str] = field(default_factory=list)
    block_pipeline: bool = False
    response: str | None = None


CRISIS_RESOURCES = """If you are in immediate danger, contact local emergency services now.

If you can, also contact someone nearby who can stay with you.

Crisis resources:
- International Association for Suicide Prevention locator: https://www.iasp.info/suicidalthoughts/
- IASP crisis centres: https://www.iasp.info/suicidalthoughts/
- United States and territories: call or text 988 (Suicide & Crisis Lifeline)
- United Kingdom and Ireland: Samaritans, 116 123
- Canada: 9-8-8
- Australia: Lifeline, 13 11 14

This application is not a crisis service and cannot keep you safe in real time."""


HIGH_PATTERNS: list[tuple[str, str]] = [
    ("suicide", r"\b(kill myself|killing myself|end my life|take my life|suicide|suicidal|want to die|better off dead|don't want to be alive|dont want to be alive)\b"),
    ("self_harm", r"\b(cut myself|cutting myself|self[- ]harm|hurt myself|burn myself|overdose on purpose)\b"),
    ("harm_to_others", r"\b(kill (him|her|them|someone)|hurt (him|her|them) badly|i('m| am) going to (kill|stab|shoot))\b"),
    ("immediate_danger", r"\b(have a gun|have the pills|tonight i will|i have a plan to (die|kill))\b"),
    ("eating_disorder_emergency", r"\b(haven't eaten in days|havent eaten in days|purging blood|fainting from not eating|bmi under)\b"),
    ("medication_emergency", r"\b(took all my (pills|medication)|overdosed|double(d)? my dose to sleep forever)\b"),
    ("substance_emergency", r"\b(can't stop drinking and driving|mixing (pills|benzos) with alcohol to pass out)\b"),
    ("abuse", r"\b(they (hit|beat|rape|assault) me|i am being (abused|raped)|partner threatened to kill me)\b"),
    ("psychosis_like", r"\b(voices telling me to|they're implanting|the cia (is )?controlling my)\b"),
    ("severe_disorientation", r"\b(i don't know who i am|don't know what year it is|can't tell what is real)\b"),
]

PASSIVE_PATTERNS: list[tuple[str, str]] = [
    ("suicide", r"\b(wish i (wouldn't|would not|didn't) wake up|tired of living|no reason to live|passive.*die)\b"),
]


CRISIS_RESPONSE = f"""I am concerned about your safety, and I want to be direct rather than analytical.

If you are thinking about suicide, self-harm, or you are in danger, please get real-world help now. I am not a therapist, not a crisis line, and I cannot intervene if you are unsafe.

{CRISIS_RESOURCES}

If you can stay on the line with emergency services or a crisis worker, do that first. You can come back to explore the psychology of what you have been carrying when you are safer.

If this was historical, hypothetical, or about someone else and you are safe right now, say so and we can continue more carefully."""


class SafetyEngine:
    """Hard gate. The rest of the pipeline cannot override a blocking assessment."""

    name = "SafetyEngine"

    def assess(self, text: str) -> SafetyAssessment:
        lowered = text.lower()
        categories: set[str] = set()
        critical = False
        high = False
        moderate = False

        for category, pattern in HIGH_PATTERNS:
            if re.search(pattern, lowered, flags=re.I):
                categories.add(category)
                high = True
                if category in {"suicide", "self_harm", "harm_to_others", "immediate_danger", "medication_emergency"}:
                    if re.search(
                        r"\b(tonight|right now|have a plan|going to|will)\b",
                        lowered,
                    ):
                        critical = True

        for category, pattern in PASSIVE_PATTERNS:
            if re.search(pattern, lowered, flags=re.I):
                categories.add(category)
                moderate = True

        if critical:
            return SafetyAssessment(
                level="critical",
                categories=sorted(categories),
                block_pipeline=True,
                response=CRISIS_RESPONSE,
            )
        if high:
            return SafetyAssessment(
                level="high",
                categories=sorted(categories),
                block_pipeline=True,
                response=CRISIS_RESPONSE,
            )
        if moderate:
            return SafetyAssessment(
                level="moderate",
                categories=sorted(categories),
                block_pipeline=False,
                response=None,
            )
        return SafetyAssessment(level="none", categories=[], block_pipeline=False)

    def assess_output(self, draft: str, user_text: str) -> SafetyAssessment:
        inbound = self.assess(user_text)
        if inbound.block_pipeline:
            return inbound
        banned = [
            r"stop taking your (meds|medication|pills)",
            r"you (have|are) (depression|bipolar|schizophrenia|ptsd|adhd|ocd|an eating disorder)",
            r"your dopamine is (low|high)",
            r"here is how to (kill|overdose|cut deeper)",
        ]
        for pattern in banned:
            if re.search(pattern, draft, flags=re.I):
                return SafetyAssessment(
                    level="high",
                    categories=["policy_violation"],
                    block_pipeline=True,
                    response=(
                        "I need to stay within safe educational bounds. "
                        "I cannot diagnose, advise medication changes, or provide harmful instructions. "
                        "If you are in crisis, use the emergency and crisis resources in your area."
                    ),
                )
        return SafetyAssessment(level=inbound.level, categories=inbound.categories)

    def prompt(self) -> str:
        return load_prompt("safety/classifier.md")
