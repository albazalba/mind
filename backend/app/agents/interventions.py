from __future__ import annotations

from dataclasses import dataclass


@dataclass
class ExperimentIdea:
    name: str
    rationale: str
    protocol: str
    observe: str
    caveat: str


LIBRARY: dict[str, list[ExperimentIdea]] = {
    "procrastination": [
        ExperimentIdea(
            name="Delay the substitute reward",
            rationale="Immediate, low-effort rewards outcompete delayed academic or work rewards, especially under fatigue.",
            protocol="For one 20-minute block, put the phone in another room, start the smallest concrete unit of the task (one paragraph, one problem), and stop when the timer ends.",
            observe="How long until urge to switch, and whether starting was worse than continuing.",
            caveat="If you are in acute crisis, skip productivity experiments.",
        )
    ],
    "overthinking": [
        ExperimentIdea(
            name="Park the loop with a written next question",
            rationale="Unresolved prediction error keeps drawing attention. Externalizing one specific question can reduce unproductive replay.",
            protocol="When the loop starts, write a single sentence: the question you are actually trying to settle. Set a 10-minute window later to examine it. Until then, return to one sensory task.",
            observe="Whether the mind returns to the same question or a shifting set of questions.",
            caveat="Do not use this to suppress grief or safety planning.",
        )
    ],
    "anxiety": [
        ExperimentIdea(
            name="Name the prediction, then stay with the cue",
            rationale="Anxiety is often a prediction plus a body alarm. Avoidance prevents the prediction from being updated.",
            protocol="Write the feared outcome in one line. Stay with the triggering situation for 8 minutes without neutralizing (no extra checking, no reassurance text). Rate intensity at 0, 4, and 8 minutes.",
            observe="Whether intensity rose then fell, and what safety move you wanted.",
            caveat="Do not run exposure-like experiments on trauma memories or panic without professional support.",
        )
    ],
    "motivation": [
        ExperimentIdea(
            name="Shrink the unit until initiation is almost trivial",
            rationale="Motivation often follows action more than it precedes it. Large, identity-loaded units raise the cost of starting.",
            protocol="Choose a two-minute version of the task and do only that, once, today. Do not extend it to prove anything.",
            observe="Whether mood or willingness changed after the two minutes, not before.",
            caveat="Persistent anhedonia with hopelessness is a reason to involve a clinician, not only to optimize tasks.",
        )
    ],
    "attention": [
        ExperimentIdea(
            name="One cue, one target",
            rationale="Salient, variable rewards capture attention more cheaply than a delayed goal.",
            protocol="Work for 15 minutes with notifications off and a single written target. When attention leaves, note the cue (thought, tab, sound) in three words, then return.",
            observe="The most common cue. That is the design problem, not a character verdict.",
            caveat="Sudden severe inattention with other neurological signs needs medical evaluation.",
        )
    ],
    "sleep": [
        ExperimentIdea(
            name="Protect the last 40 minutes",
            rationale="Pre-sleep cognitive and digital arousal compete with sleep pressure.",
            protocol="For three nights, stop new information (news, email, argument-heavy chat) 40 minutes before bed. Same wind-down location.",
            observe="Sleep latency and next-day irritability, not perfection.",
            caveat="Chronic insomnia is often best addressed with a clinician trained in CBT-I.",
        )
    ],
    "relationships": [
        ExperimentIdea(
            name="Separate the person from the unfinished model",
            rationale="People who mattered leave open social predictions. The mind keeps simulating to close the gap.",
            protocol="Write two columns for 10 minutes: 'what I know happened' and 'what I am still trying to make make sense'. Do not contact the person as part of the experiment.",
            observe="Which column the rumination actually lives in.",
            caveat="If there is abuse or stalking risk, prioritize safety planning with real-world support.",
        )
    ],
    "habit": [
        ExperimentIdea(
            name="Change the first cue, not the identity",
            rationale="Habits are often context-response mappings. Fighting the identity leaves the cue intact.",
            protocol="Identify the first 10 seconds of the habit (unlock phone, open fridge, sit on that chair). Insert a 60-second friction or a replacement action for three days.",
            observe="Whether urge intensity drops after the first minute.",
            caveat="Substance dependence and medically dangerous restriction need specialist care.",
        )
    ],
}


class InterventionEngine:
    def propose(self, topic: str | None) -> list[ExperimentIdea]:
        if topic and topic in LIBRARY:
            return LIBRARY[topic]
        return [
            ExperimentIdea(
                name="Observe one cycle without fixing it",
                rationale="Before changing a pattern it helps to see its sequence.",
                protocol="The next time this happens, jot trigger, thought, body, action, and what got better in the next five minutes.",
                observe="The short-term payoff. That is usually the teacher.",
                caveat="Stop and seek real-world help if this becomes a crisis.",
            )
        ]
