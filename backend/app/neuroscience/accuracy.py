from __future__ import annotations

import re

MYTHS: list[tuple[str, str]] = [
    (
        r"dopamine (causes|equals|is) (happiness|pleasure)",
        "Dopamine is more closely tied to wanting, salience, and reward prediction than to pleasure itself.",
    ),
    (
        r"your dopamine is (low|high|imbalanced)",
        "Individual dopamine levels cannot be inferred from a description of mood or motivation.",
    ),
    (
        r"your serotonin is (low|high)",
        "Serotonin cannot be measured from a conversation, and the 'low serotonin causes depression' story is an oversimplification.",
    ),
    (
        r"the amygdala (controls|causes|is responsible for) (fear|emotion)",
        "Threat-related processing involves distributed networks; the amygdala is not a standalone 'fear center'.",
    ),
    (
        r"90% unused|ten percent of (the )?brain",
        "The claim that humans use only 10% of the brain is a myth.",
    ),
    (
        r"left[- ]brain|right[- ]brain personality",
        "Hemispheric specialization exists, but left-brain/right-brain personality types are not a serious scientific model.",
    ),
    (
        r"rewire your brain in 21 days",
        "Neuroplasticity is real and ongoing, but it is not a 21-day guarantee and is not uniformly 'rewiring'.",
    ),
    (
        r"trauma permanently (changes|damages|destroys) your brain",
        "Stress and trauma can be associated with measurable brain and body changes; 'permanent damage' as a single fate is not an accurate frame.",
    ),
]


class ScientificAccuracyLayer:
    def qualify(self, text: str) -> tuple[str, list[str]]:
        flags: list[str] = []
        revised = text
        for pattern, correction in MYTHS:
            if re.search(pattern, revised, flags=re.I):
                flags.append(correction)
                revised = re.sub(pattern, "[qualified claim]", revised, flags=re.I)
        return revised, flags

    def scan_claims(self, text: str) -> list[str]:
        return [correction for pattern, correction in MYTHS if re.search(pattern, text, flags=re.I)]
