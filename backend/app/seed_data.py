from __future__ import annotations

"""Curated knowledge. Citations must be real; do not add papers without DOI or PMID."""

CONCEPTS = [
    {
        "slug": "rumination",
        "name": "Rumination",
        "domain": "psychology",
        "definition": "Repetitive, passive focus on one's distress and its possible causes and consequences, often about the past, without moving into active problem-solving.",
        "explanation": "Rumination is a form of repetitive negative thinking. It can keep unresolved questions and negative affect in working memory, which makes the material feel urgent and unfinished. It is associated with depressed and anxious mood in a large observational and experimental literature. It is a process, not a diagnosis.",
        "evidence_level": "high",
        "keywords": ["overthinking", "replay", "dwelling", "repetitive negative thinking"],
        "faq": [
            {
                "q": "Is rumination the same as reflection?",
                "a": "Reflection can be concrete and oriented toward a next step. Rumination tends to be abstract, circular, and affect-laden ('why am I like this') without updating the situation.",
            }
        ],
        "content": """Rumination is best treated as a cognitive *process*: a way of using attention, not a personality type.

A useful distinction, supported by clinical and cognitive research, is between concrete processing (what happened, what is controllable now) and abstract, evaluative looping. The second form is more strongly linked to sustained negative affect.

Neuroscience accounts sometimes relate repetitive self-focus to default-mode and control-network dynamics. Those accounts are models of possible systems, not a scan of any one person. The safer claim is psychological: attention keeps returning to an unresolved, self-relevant problem, and the return itself can become habitual.

Common maintaining factors include:
- the feeling that thinking harder will finally settle the question
- avoidance of the affect that appears if rumination stops
- an intolerance of unfinished meaning

None of this implies a disorder.""",
    },
    {
        "slug": "worry",
        "name": "Worry",
        "domain": "psychology",
        "definition": "Repetitive, future-oriented thought about possible threat, often experienced as an attempt to prevent or prepare for a bad outcome.",
        "explanation": "Worry differs from rumination mainly in temporal focus. It can function as a mental safety behavior: it feels like doing something about uncertainty. That feeling of usefulness can reinforce the habit even when it does not improve decisions.",
        "evidence_level": "high",
        "keywords": ["what if", "future", "anxiety", "overthinking"],
        "faq": [],
        "content": """Worry is future-oriented repetitive thought. It often clusters with intolerance of uncertainty: the mind prefers a painful forecast to an open one.

A practical split: is the thinking producing a decision, a plan, or only a rehearsal of catastrophe? The last of these is the loop worth studying, not a moral failure.""",
    },
    {
        "slug": "attention",
        "name": "Attention",
        "domain": "cognitive",
        "definition": "The set of processes that select some information for deeper processing while other information is treated as background.",
        "explanation": "Attention is limited and competitive. Salient, novel, self-relevant, or reward-predictive cues can capture it even when a longer-term goal is clear. Fatigue, sleep loss, and stress reliably degrade control over that competition.",
        "evidence_level": "high",
        "keywords": ["focus", "distract", "salience", "concentration"],
        "faq": [],
        "content": """Attention is not a character trait. It is a limited control system operating in a world of designed cues.

Two ideas matter for everyday life. First, selection is competitive: something wins. Second, control is costly. Under sleep loss or stress, the cheaper, more practiced, or more immediately rewarding target is more likely to win. That is a systems description, not an excuse and not a diagnosis.""",
    },
    {
        "slug": "cognitive-control",
        "name": "Cognitive control",
        "domain": "neuroscience",
        "definition": "The capacity to maintain goals, suppress competing responses, and adjust behavior when conditions change — often associated with prefrontal and frontoparietal systems in group research.",
        "explanation": "Cognitive control is effortful and easily taxed. Stress signalling can bias the brain toward more habitual or threat-oriented responding. This is a population-level finding, not a measurement of your prefrontal cortex.",
        "evidence_level": "high",
        "keywords": ["executive", "willpower", "inhibition", "prefrontal"],
        "faq": [],
        "content": """Cognitive control is the set of functions that keep a goal active against distraction and habit. It is not a moral reservoir.

Arnsten and others have reviewed how stress chemistry can impair prefrontal function in animals and is consistent with human findings of worse working memory and flexibility under acute stress. The correct public translation is modest: when you are threatened or depleted, the brain's control systems are not at their best. It is not: 'your prefrontal cortex is broken.'""",
    },
    {
        "slug": "executive-function",
        "name": "Executive function",
        "domain": "cognitive",
        "definition": "An umbrella for goal-directed control processes, including updating working memory, shifting, and inhibition.",
        "explanation": "Executive function is a research construct with several partially separable components. Everyday 'I can't get myself to start' may involve any mix of working memory, emotion, reward, and sleep — not a single executive switch.",
        "evidence_level": "high",
        "keywords": ["working memory", "planning", "inhibition"],
        "faq": [],
        "content": """Executive function is a family of control skills, not one organ. Baddeley's working-memory model remains a useful cognitive map: a limited workspace plus control.

Failures of starting, switching, or stopping are therefore under-determined. The same surface problem can come from threat, boredom, unclear goals, or a cue-rich environment.""",
    },
    {
        "slug": "predictive-processing",
        "name": "Predictive processing",
        "domain": "neuroscience",
        "definition": "A family of theories in which the brain continuously generates predictions about sensory and interoceptive input and updates those predictions when error is surprising enough.",
        "explanation": "Predictive processing is an influential framework, not a settled fact about every experience. It is useful for talking about why unfinished social or threat questions stay 'loud': they are unresolved prediction problems. Treat mechanistic detail as a model.",
        "evidence_level": "limited",
        "keywords": ["prediction error", "prior", "bayesian brain"],
        "faq": [],
        "content": """The brain is not a camera. A wide range of theories describe it as a prediction engine that spends energy on what it did not expect.

This is scientifically active and partly speculative at the level of personal experience. It is fair to say that unresolved, self-relevant uncertainty is attentionally expensive. It is not fair to say we have measured your prediction errors.""",
    },
    {
        "slug": "reward",
        "name": "Reward and motivation systems",
        "domain": "neuroscience",
        "definition": "Interacting systems that learn which cues predict valued outcomes, invigorate pursuit, and distinguish wanting from liking.",
        "explanation": "Dopamine is often popularly described as the pleasure chemical. A more careful reading of the literature, including Berridge and Robinson, separates incentive salience (wanting) from hedonic impact (liking). Rapid, unpredictable, low-effort rewards can outcompete delayed, high-effort ones without implying that you 'don't care'.",
        "evidence_level": "high",
        "keywords": ["dopamine", "wanting", "reinforcement", "instagram"],
        "faq": [
            {
                "q": "Does a habit mean my dopamine is low?",
                "a": "No. Conversation cannot measure your dopamine. Many reward effects are about learning and cue-triggered wanting, not a personal chemical deficit.",
            }
        ],
        "content": """Reward is not one substance and not one feeling.

Schultz, Dayan and Montague (1997) described dopamine neurons tracking reward prediction errors in animals — a foundational experimental result. Berridge and Robinson separated wanting from liking. Together they undermine the slogan 'dopamine = happiness'.

For everyday design: a feed that is variable, social, and cheap will often win against a paper that is delayed, evaluative, and effortful. That is reinforcement and effort valuation, not proof of a personal dopamine disorder.""",
    },
    {
        "slug": "dopamine-myth",
        "name": "Dopamine myths",
        "domain": "neuroscience",
        "definition": "Popular claims that reduce motivation or pleasure to a single measurable dopamine level in an individual.",
        "explanation": "These claims outrun the evidence. Dopamine has important roles in learning and invigoration. It is not a happiness meter, and this application cannot read yours.",
        "evidence_level": "high",
        "keywords": ["dopamine detox", "chemical imbalance", "low dopamine"],
        "faq": [],
        "content": """Reject, or heavily qualify:
- 'Your dopamine is low.'
- 'Dopamine causes happiness.'
- 'A dopamine detox resets the brain in a week.'

Keep:
- Reward prediction and cue-triggered wanting are real research topics.
- Easy, variable rewards can dominate hard, delayed ones.
- Sleep, stress, and context change control and valuation.""",
    },
    {
        "slug": "habit-formation",
        "name": "Habit formation",
        "domain": "behavioral",
        "definition": "The process by which a behavior, repeated in a stable context, comes to be triggered more by cue than by a freshly computed goal.",
        "explanation": "Wood and others describe habits as context-response mappings. They are efficient. They are also why insight alone often fails: the cue is still there. Changing the first seconds of the sequence is usually more powerful than arguing with the identity ('I am lazy').",
        "evidence_level": "high",
        "keywords": ["cue", "routine", "automatic", "repeat"],
        "faq": [],
        "content": """Habits are learned shortcuts. They free attention — and they keep firing when the original goal has changed.

A practical model: cue → response → payoff. The payoff may be pleasure or the removal of discomfort. Either can teach the next repetition. Identity lectures leave the cue untouched.""",
    },
    {
        "slug": "motivation",
        "name": "Motivation",
        "domain": "psychology",
        "definition": "Processes that initiate, energize, and direct behavior toward outcomes — including value, expectancy, effort cost, and meaning.",
        "explanation": "Motivation is not a single fuel tank. People often wait to feel ready. Research on behavioral activation and on reward suggests that action can restore some willingness, while fatigue, unclear goals, and perfectionistic cost can suppress initiation.",
        "evidence_level": "moderate",
        "keywords": ["drive", "apathy", "value", "effort"],
        "faq": [],
        "content": """Motivation is computed, not bestowed. Expected value, effort, delay, identity, and mood all enter.

A common trap is treating the absence of a feeling as evidence that the goal does not matter. Another is loading the first step with a demand for a perfect performance. Both raise the cost of starting.""",
    },
    {
        "slug": "procrastination",
        "name": "Procrastination",
        "domain": "psychology",
        "definition": "The voluntary delay of an intended action despite expecting to be worse off for the delay.",
        "explanation": "Contemporary accounts emphasize emotion regulation as much as time management: the task is aversive (boredom, fear of evaluation, confusion), and a short-term mood repair wins. Immediate digital rewards make that repair cheap.",
        "evidence_level": "moderate",
        "keywords": ["delay", "avoid", "deadline", "scroll"],
        "faq": [],
        "content": """Procrastination is often mood repair in disguise. The person is not choosing 'nothing'; they are choosing a state change.

Useful levers: shrink the first unit, delay the substitute reward, reduce evaluative load, and treat sleep and stress as part of the control system — not as moral extras.""",
    },
    {
        "slug": "anxiety",
        "name": "Anxiety",
        "domain": "clinical",
        "definition": "A future-oriented state of apprehension with cognitive, bodily, and behavioral components. As a word it names an experience, not automatically a disorder.",
        "explanation": "Anxiety involves prediction of threat, bodily arousal, and often avoidance or safety behavior. Avoidance can reduce fear now and preserve fear later. Group research on exposure and CBT is strong for many anxiety problems in clinical populations; that does not diagnose the reader.",
        "evidence_level": "high",
        "keywords": ["worry", "panic", "nervous", "threat"],
        "faq": [],
        "content": """Anxiety is a coordinated response, not a single chemical event.

Psychologically: a prediction of harm plus an urge to reduce uncertainty. Physiologically: autonomic arousal that can be real and loud without proving the prediction. Behaviorally: avoidance and safety moves that prevent the prediction from being tested.

This site does not diagnose anxiety disorders.""",
    },
    {
        "slug": "fear",
        "name": "Fear",
        "domain": "neuroscience",
        "definition": "A defensive response to perceived imminent threat, studied across conditioning, extinction, and distributed neural systems.",
        "explanation": "Fear learning and extinction are among the best-mapped topics in behavioral neuroscience. Popular culture assigns fear to 'the amygdala'. Threat processing is distributed; hippocampus, prefrontal systems, and body state all participate. Extinction is new learning, not erasure.",
        "evidence_level": "high",
        "keywords": ["threat", "phobia", "conditioning", "amygdala"],
        "faq": [
            {
                "q": "Is the amygdala the fear center?",
                "a": "No. Amygdala circuitry is important in many threat-related processes, especially in animal models, but fear is not localized to one region and is not 'caused' by your amygdala in a conversational sense.",
            }
        ],
        "content": """Fear conditioning and extinction give a precise language for why avoided cues stay powerful: the person does not stay long enough for a new prediction to be learned.

LeDoux's reviews are important and also easy to over-simplify. Pessoa and others argue for treating emotion and cognition as interacting, distributed systems. That is the stance this product takes.""",
    },
    {
        "slug": "stress",
        "name": "Stress",
        "domain": "neuroscience",
        "definition": "The brain and body's response to perceived demand or threat, including autonomic and neuroendocrine cascades. Adaptive in bursts; costly when unremitting.",
        "explanation": "McEwen's work on allostasis describes both protection and wear. Acute stress can sharpen some forms of responding and impair prefrontal control. Chronic stress is associated with sleep disruption, memory complaints, and mood change in a large literature — with important individual differences.",
        "evidence_level": "high",
        "keywords": ["cortisol", "pressure", "burnout", "allostasis"],
        "faq": [],
        "content": """Stress is a process, not a vibe.

Short-term: more arousal, narrowed attention, a bias toward habit or defense. Longer-term: sleep, memory, immunity, and mood can all shift. Cortisol is one mediator among many; 'your cortisol is high' is not something this application can know.

See also HPA axis, sleep, and cognitive control.""",
    },
    {
        "slug": "hpa-axis",
        "name": "HPA axis",
        "domain": "neuroscience",
        "definition": "The hypothalamic–pituitary–adrenal cascade that helps coordinate hormonal responses to stress, including cortisol in humans.",
        "explanation": "The HPA axis is a real, well-described system. It is also routinely abused in pop science. Diurnal rhythms, context, and individual differences are large. A feeling of stress is not a lab value.",
        "evidence_level": "high",
        "keywords": ["cortisol", "adrenal", "neuroendocrine"],
        "faq": [],
        "content": """The HPA axis links brain appraisal to hormonal output. That link is established.

What is not established from a chat: your personal cortisol curve, whether it is 'adrenal fatigue' (not a recognized medical diagnosis in the way wellness marketing uses it), or that a supplement will reset the axis.""",
    },
    {
        "slug": "sleep-and-the-brain",
        "name": "Sleep and the brain",
        "domain": "neuroscience",
        "definition": "Sleep is an active brain state supporting memory, emotional processing, metabolic recovery, and next-day control.",
        "explanation": "Sleep restriction reliably impairs attention and can increase emotional reactivity. Walker and many others have reviewed cognitive and affective consequences. Sleep is one of the highest-leverage, least mystical interventions available — and chronic insomnia still deserves clinical care.",
        "evidence_level": "high",
        "keywords": ["insomnia", "tired", "memory", "focus"],
        "faq": [],
        "content": """If control, mood, and craving all worsen together, sleep is a first systems question, not an afterthought.

Evidence that sleep supports memory consolidation and that deprivation harms attention is strong. Evidence for every popular sleep hack is not.""",
    },
    {
        "slug": "memory",
        "name": "Memory",
        "domain": "cognitive",
        "definition": "Multiple systems for encoding, storing, and retrieving experience — including working, episodic, semantic, and procedural memory.",
        "explanation": "Emotional arousal can change what is prioritized for encoding. Stress can help or harm depending on timing and intensity. Reconsolidation research is real and also easy to overclaim in self-help. You cannot 'erase' a person from memory by insight alone.",
        "evidence_level": "high",
        "keywords": ["remember", "forget", "episodic", "working memory"],
        "faq": [],
        "content": """Memory is several systems. Working memory is a limited workspace. Episodic memory is experience in time. Emotional significance biases what is kept and what is replayed.

Medial temporal systems are central to declarative memory in a large neuroscience literature. That does not mean a painful memory 'lives in one place' waiting to be deleted.""",
    },
    {
        "slug": "emotion",
        "name": "Emotion",
        "domain": "psychology",
        "definition": "Coordinated shifts in appraisal, body state, action tendency, and feeling. Not a single circuit and not the opposite of reason.",
        "explanation": "Pessoa and others argue that emotion and cognition are intertwined. Emotions are information about value and prediction, sometimes noisy. Numbness can be a regulatory outcome, not an absence of a mind.",
        "evidence_level": "moderate",
        "keywords": ["feeling", "affect", "mood", "numb"],
        "faq": [],
        "content": """Emotion is not the enemy of thinking. It is part of how organisms rank what matters.

A distributed view beats a museum of centers: one region for fear, one for love, one for anger. Those maps are teaching cartoons.""",
    },
    {
        "slug": "emotional-regulation",
        "name": "Emotional regulation",
        "domain": "psychology",
        "definition": "Processes that change the trajectory of an emotion — including situation selection, attention, reappraisal, and response modulation.",
        "explanation": "Gross's process model remains a clear map. Some strategies (rumination, suppression in some contexts) are costlier than others (reappraisal, acceptance, problem-solving), with important context effects. Regulation skill is learnable and is not the same as never feeling.",
        "evidence_level": "high",
        "keywords": ["cope", "calm down", "reappraisal", "suppression"],
        "faq": [],
        "content": """Regulation is a sequence. You can change the situation, the attention, the meaning, or the response.

No strategy wins everywhere. Suppression can be useful in a meeting and costly as a lifestyle. Reappraisal helps when the interpretation is actually negotiable.""",
    },
    {
        "slug": "interoception",
        "name": "Interoception",
        "domain": "neuroscience",
        "definition": "Sensing and interpreting internal bodily signals — heartbeat, breath, gut, tension.",
        "explanation": "Anxiety is often a conversation between prediction and body signal. Noticing the body without immediately treating every surge as danger is a trainable skill in several therapies. Interoceptive research is growing; personal claims should stay modest.",
        "evidence_level": "moderate",
        "keywords": ["heartbeat", "gut", "body", "panic"],
        "faq": [],
        "content": """The body is not a side channel. Predictions about internal state help explain why a racing heart can become a story about catastrophe.

This is a research area with real findings and real gaps. We do not claim to have mapped your insula.""",
    },
    {
        "slug": "avoidance",
        "name": "Avoidance",
        "domain": "behavioral",
        "definition": "Behavior that reduces contact with an aversive cue, thought, or feeling, and is often maintained by negative reinforcement.",
        "explanation": "Avoidance works — that is the problem. Relief teaches the next avoidance. Exposure-based therapies use this learning principle carefully in clinical settings. Casual 'just expose yourself' advice can be unsafe for trauma.",
        "evidence_level": "high",
        "keywords": ["escape", "safety behavior", "put off"],
        "faq": [],
        "content": """Negative reinforcement is relief as a teacher. The mind learns: this move made the feeling drop.

That is why avoidance spreads. It is also why some clinical methods ask people to stay with a feared cue long enough for a new prediction to form — work that should be paced and, for trauma, professionally held.""",
    },
    {
        "slug": "attachment",
        "name": "Attachment",
        "domain": "developmental",
        "definition": "A developmental framework for how early (and later) relationship experience shapes expectations of closeness, threat, and repair.",
        "explanation": "Attachment research is substantial and also over-applied in pop psychology. Styles are dimensional tendencies, not destinies or diagnoses. Adult relationships can update expectations. This product will not assign you a type.",
        "evidence_level": "moderate",
        "keywords": ["abandon", "closeness", "reject", "bond"],
        "faq": [],
        "content": """Attachment theory is a map of relational expectancies. It is not a personality quiz with four boxes that explain your life.

Useful idea: the mind predicts whether others will be available under stress. Those predictions can be revised. They are not a sentence.""",
    },
    {
        "slug": "social-cognition",
        "name": "Social cognition",
        "domain": "psychology",
        "definition": "How people perceive, interpret, and remember other minds — including reputation, rejection, and fairness.",
        "explanation": "Social evaluation is a high-priority stimulus for primates. Rejection can hurt in a way that borrows some of the language of physical pain research, without being identical to a broken bone. Over-reading others' minds is a common, understandable error under threat.",
        "evidence_level": "moderate",
        "keywords": ["rejection", "embarrassment", "status", "other people"],
        "faq": [],
        "content": """Other people are the most complex objects we model. When the model is incomplete, the mind often fills it with threat, especially after prior hurt.

That fill-in is a hypothesis. It feels like perception.""",
    },
    {
        "slug": "learning",
        "name": "Learning",
        "domain": "behavioral",
        "definition": "Enduring change in behavior or prediction based on experience — including classical and operant conditioning and more cognitive forms.",
        "explanation": "Most 'why do I keep doing this' questions are learning questions. Cues, contingencies, and relief are more precise than willpower. Plasticity makes change possible and also makes repetition sticky.",
        "evidence_level": "high",
        "keywords": ["conditioning", "reinforcement", "extinction"],
        "faq": [],
        "content": """If a behavior persists, look for what it pays in the next minutes. Learning theory is still the least mystical explanation available.""",
    },
    {
        "slug": "decision-making",
        "name": "Decision making",
        "domain": "cognitive",
        "definition": "Selecting actions under uncertainty, with well-documented biases, value computations, and sensitivity to framing and delay.",
        "explanation": "Prospect theory showed that losses and gains are not psychologically symmetric. Delay, effort, and social evaluation further warp choice. Indecision is often threat management, not a lack of intelligence.",
        "evidence_level": "high",
        "keywords": ["choice", "bias", "risk", "indecision"],
        "faq": [],
        "content": """Kahneman and Tversky's prospect theory remains a landmark: people evaluate outcomes relative to a reference point, and losses can loom larger than gains.

That does not make every personal choice 'irrational'. It means the mind is using a particular value system, not a spreadsheet.""",
    },
    {
        "slug": "cognitive-biases",
        "name": "Cognitive biases",
        "domain": "cognitive",
        "definition": "Systematic deviations from a normative model of judgment — useful as names for patterns, dangerous as a way to dismiss a person.",
        "explanation": "Confirmation bias, availability, catastrophizing, mind-reading: these labels can help a thought explorer. They are not insults and not diagnoses. Many 'biases' are adaptations that misfire in modern evaluative environments.",
        "evidence_level": "high",
        "keywords": ["bias", "heuristic", "thinking error"],
        "faq": [],
        "content": """Bias names are tools. Used well, they slow a thought down. Used badly, they become a new way to attack the self ('I am so biased').

Prefer: 'this prediction may be using a shortcut.'""",
    },
    {
        "slug": "neuroplasticity",
        "name": "Neuroplasticity",
        "domain": "neuroscience",
        "definition": "The nervous system's capacity to change structure and function with experience, across multiple timescales.",
        "explanation": "Plasticity is real and ordinary. It is not a 21-day guarantee and not proof that trauma has 'permanently destroyed' a brain or that a product can 'rewire' you on a schedule.",
        "evidence_level": "high",
        "keywords": ["rewire", "change", "synapse"],
        "faq": [],
        "content": """Synapses change. Maps reorganize. Skills carve efficiency. That is enough wonder without the marketing.

Be suspicious of precise timelines and of claims that a single protocol will permanently rewire a life.""",
    },
    {
        "slug": "default-mode-network",
        "name": "Default mode network",
        "domain": "neuroscience",
        "definition": "A set of interacting brain regions more active during internally oriented thought, including some forms of self-referential processing, in group neuroimaging.",
        "explanation": "The DMN is a useful research construct. It is not your 'ego center' and is not proven to be 'overactive' in a given person who ruminates. Treat popular DMN stories as metaphors until a study is actually cited.",
        "evidence_level": "moderate",
        "keywords": ["mind wandering", "self", "resting state"],
        "faq": [],
        "content": """Resting-state networks are group discoveries. Linking them to a single evening of rumination is a leap.

Fair use: internally oriented thought has a neural substrate. Unfair use: 'your DMN is broken.'""",
    },
]

RELATIONS = [
    ("rumination", "attention", "involves", "Rumination is in part an attentional loop."),
    ("rumination", "cognitive-control", "constrained_by", "Control systems are often trying to switch away and failing."),
    ("rumination", "default-mode-network", "related_to", "Self-referential processing is a research neighbor — not a diagnosis."),
    ("rumination", "worry", "related_to", "Both are repetitive negative thinking with different time orientations."),
    ("worry", "anxiety", "maintains", "Worry can function as a safety behavior."),
    ("anxiety", "fear", "related_to", "Overlapping defensive systems, different typical time scales."),
    ("anxiety", "avoidance", "maintained_by", "Avoidance and safety behaviors can preserve threat predictions."),
    ("anxiety", "interoception", "involves", "Body signals are often part of the alarm."),
    ("fear", "learning", "involves", "Conditioning and extinction."),
    ("stress", "hpa-axis", "involves", "One neuroendocrine arm of the stress response."),
    ("stress", "cognitive-control", "impairs", "Acute stress can bias away from flexible control."),
    ("stress", "sleep-and-the-brain", "interacts_with", "Bidirectional."),
    ("stress", "memory", "modulates", "Timing and intensity matter."),
    ("stress", "emotional-regulation", "taxes", "Regulation is harder under load."),
    ("sleep-and-the-brain", "attention", "supports", "Deprivation reliably harms attention."),
    ("sleep-and-the-brain", "memory", "supports", "Consolidation literature."),
    ("sleep-and-the-brain", "emotional-regulation", "supports", "Affect is often more reactive after poor sleep."),
    ("procrastination", "reward", "involves", "Immediate rewards versus delayed ones."),
    ("procrastination", "habit-formation", "becomes", "The delay sequence can become cued."),
    ("procrastination", "motivation", "related_to", "Initiation and value."),
    ("procrastination", "executive-function", "involves", "Starting is a control problem among others."),
    ("reward", "dopamine-myth", "qualified_by", "Do not collapse reward into a happiness chemical."),
    ("habit-formation", "learning", "is_a", "Context-response learning."),
    ("motivation", "reward", "involves", "Value and invigoration."),
    ("emotion", "emotional-regulation", "regulated_by", "Process model."),
    ("emotion", "interoception", "involves", "Body state is part of affect."),
    ("attachment", "social-cognition", "shapes", "Relational priors."),
    ("social-cognition", "rumination", "can_trigger", "Unresolved social prediction."),
    ("decision-making", "cognitive-biases", "exhibits", "Systematic patterns under uncertainty."),
    ("cognitive-control", "executive-function", "overlaps", "Related constructs."),
    ("neuroplasticity", "learning", "enables", "Change with experience."),
    ("predictive-processing", "anxiety", "frames", "Threat as prediction."),
    ("predictive-processing", "interoception", "frames", "Predicted body states."),
]

FRAMEWORKS = [
    {
        "slug": "cbt",
        "name": "Cognitive behavioral therapy",
        "description": "A family of approaches that examine links among situation, thought, emotion, and behavior, and test those links with experiments.",
        "when_relevant": "When interpretations and safety behaviors appear to be maintaining distress.",
        "caveats": "A resemblance to CBT concepts is not a prescription and not a diagnosis. Meta-analyses support CBT for many conditions in clinical care; that is not a personal treatment plan.",
    },
    {
        "slug": "act",
        "name": "Acceptance and commitment therapy",
        "description": "A contextual approach emphasizing willingness, defusion from thoughts, and values-based action.",
        "when_relevant": "When struggle with internal experience is adding a second layer of suffering, or when values are clear but avoidance is steering.",
        "caveats": "ACT is a lens. 'Accept everything' is a cartoon of it.",
    },
    {
        "slug": "dbt",
        "name": "Dialectical behavior therapy",
        "description": "Skills-focused treatment originally developed for severe emotion dysregulation, including distress tolerance and interpersonal effectiveness.",
        "when_relevant": "When emotions escalate quickly and the person needs concrete regulation skills.",
        "caveats": "DBT is a full treatment model. Borrowing a skill is not the same as being 'in DBT'.",
    },
    {
        "slug": "behavioral-activation",
        "name": "Behavioral activation",
        "description": "Scheduling and protecting contact with sources of mastery and valued activity, especially when mood has reduced initiation.",
        "when_relevant": "When withdrawal is flattening reward and the day has lost structure.",
        "caveats": "Activation is not a command to grind. Context and safety matter.",
    },
    {
        "slug": "mi",
        "name": "Motivational interviewing",
        "description": "A conversational style that explores ambivalence without forcing a side.",
        "when_relevant": "When part of the person wants change and part does not.",
        "caveats": "Not a trick to manufacture compliance.",
    },
    {
        "slug": "exposure",
        "name": "Exposure-based approaches",
        "description": "New learning in the presence of a feared cue so that the threat prediction can update.",
        "when_relevant": "When avoidance is clearly maintaining fear of an external cue.",
        "caveats": "Do not improvise trauma exposure. Clinical judgment and consent matter.",
    },
    {
        "slug": "mindfulness",
        "name": "Mindfulness-based approaches",
        "description": "Training attention toward present-moment experience with less immediate judgment or struggle.",
        "when_relevant": "When the person is fused with thought-streams or body alarms.",
        "caveats": "Mindfulness is not universally soothing and can be aversive for some trauma histories.",
    },
    {
        "slug": "schema",
        "name": "Schema-focused ideas",
        "description": "Long-standing patterns of meaning about self and others, often learned early and triggered now.",
        "when_relevant": "When the same relational or self-evaluative story repeats across contexts.",
        "caveats": "Schema language is easy to reify into a false identity. Keep it hypothetical.",
    },
    {
        "slug": "cft",
        "name": "Compassion-focused approaches",
        "description": "Work on threat, drive, and soothing systems, especially when shame and self-attack dominate.",
        "when_relevant": "When the inner stance is punitive and that stance is maintaining the loop.",
        "caveats": "Compassion is a practice, not a demand to feel warm on cue.",
    },
    {
        "slug": "problem-solving",
        "name": "Problem-solving approaches",
        "description": "Structured definition of a solvable problem, generation of options, and review.",
        "when_relevant": "When the situation is actually controllable and rumination has replaced action.",
        "caveats": "Not every pain is a puzzle. Grief and injustice are not 'solved'.",
    },
]

PAPERS = [
    {
        "title": "A neural substrate of prediction and reward",
        "year": 1997,
        "journal": "Science",
        "doi": "10.1126/science.275.5306.1593",
        "pmid": "9278512",
        "abstract": "Dopamine neurons in primates report rewards relative to their prediction, a foundational experimental result for reward-learning models.",
        "study_type": "experimental",
        "population": "Nonhuman primates",
        "sample_size": None,
        "findings": "Phasic dopamine responses tracked reward prediction errors rather than reward presence alone.",
        "limitations": "Animal electrophysiology; not a measure of human happiness or of any one reader's dopamine.",
        "evidence_strength": "high",
        "url": "https://pubmed.ncbi.nlm.nih.gov/9278512/",
    },
    {
        "title": "What is the role of dopamine in reward: hedonic impact, reward learning, or incentive salience?",
        "year": 1998,
        "journal": "Brain Research Reviews",
        "doi": "10.1016/s0165-0173(98)00019-8",
        "pmid": "9858756",
        "abstract": "Reviews evidence separating dopamine's role in wanting and learning from the hedonic impact of rewards.",
        "study_type": "systematic-review",
        "population": "Mostly animal, with human implications",
        "sample_size": None,
        "findings": "Dopamine is more closely tied to incentive salience and some forms of learning than to pleasure itself.",
        "limitations": "Review of a mixed literature; human translation must stay cautious.",
        "evidence_strength": "high",
        "url": "https://pubmed.ncbi.nlm.nih.gov/9858756/",
    },
    {
        "title": "The role of rumination in depressive disorders and mixed anxiety/depressive symptoms",
        "year": 2000,
        "journal": "Journal of Abnormal Psychology",
        "doi": "10.1037/0021-843X.109.3.504",
        "pmid": "10847211",
        "abstract": "Longitudinal evidence that rumination predicts depressive symptoms and mixed anxiety-depression.",
        "study_type": "longitudinal",
        "population": "Community adults",
        "sample_size": None,
        "findings": "Ruminative response style predicted later distress, supporting rumination as a maintaining process.",
        "limitations": "Self-report; does not establish a single neural mechanism.",
        "evidence_strength": "moderate",
        "url": "https://pubmed.ncbi.nlm.nih.gov/10847211/",
    },
    {
        "title": "The Efficacy of Cognitive Behavioral Therapy: A Review of Meta-analyses",
        "year": 2012,
        "journal": "Cognitive Therapy and Research",
        "doi": "10.1007/s10608-012-9476-1",
        "pmid": "23459093",
        "abstract": "Review of meta-analyses examining CBT across a range of conditions.",
        "study_type": "meta-analysis",
        "population": "Clinical trial samples across disorders",
        "sample_size": None,
        "findings": "CBT shows robust effects for many problems in clinical trials, with variation by condition and comparison condition.",
        "limitations": "Trial populations are not website users; efficacy is not a personal prescription.",
        "evidence_strength": "high",
        "url": "https://pubmed.ncbi.nlm.nih.gov/23459093/",
    },
    {
        "title": "Stress signalling pathways that impair prefrontal cortex structure and function",
        "year": 2009,
        "journal": "Nature Reviews Neuroscience",
        "doi": "10.1038/nrn2648",
        "pmid": "19455173",
        "abstract": "Review of how stress chemical signalling can impair prefrontal structure and function.",
        "study_type": "systematic-review",
        "population": "Mostly animal with human consistency notes",
        "sample_size": None,
        "findings": "Stress signalling can weaken prefrontal control and bias toward more habitual or amygdala-weighted responding in models.",
        "limitations": "Mechanistic detail is stronger in animals; do not infer a reader's anatomy.",
        "evidence_strength": "high",
        "url": "https://pubmed.ncbi.nlm.nih.gov/19455173/",
    },
    {
        "title": "The role of sleep in cognition and emotion",
        "year": 2009,
        "journal": "Annals of the New York Academy of Sciences",
        "doi": "10.1111/j.1749-6632.2009.04416.x",
        "pmid": "19338508",
        "abstract": "Review of sleep's contribution to cognitive and emotional functioning.",
        "study_type": "systematic-review",
        "population": "Human and animal literature",
        "sample_size": None,
        "findings": "Sleep supports memory and affective processing; deprivation impairs these functions.",
        "limitations": "Review; some popular extrapolations of this literature go beyond the data.",
        "evidence_strength": "high",
        "url": "https://pubmed.ncbi.nlm.nih.gov/19338508/",
    },
    {
        "title": "Psychology of habit",
        "year": 2016,
        "journal": "Annual Review of Psychology",
        "doi": "10.1146/annurev-psych-122414-033417",
        "pmid": "26361052",
        "abstract": "Review of habit as context-response learning and its implications for behavior change.",
        "study_type": "systematic-review",
        "population": "Human behavioral research",
        "sample_size": None,
        "findings": "Habits form through repetition in stable contexts and can persist when goals change.",
        "limitations": "Laboratory and field literatures do not cover every everyday habit equally.",
        "evidence_strength": "high",
        "url": "https://pubmed.ncbi.nlm.nih.gov/26361052/",
    },
    {
        "title": "Protective and damaging effects of stress mediators",
        "year": 1998,
        "journal": "New England Journal of Medicine",
        "doi": "10.1056/NEJM199801153380307",
        "pmid": "9428819",
        "abstract": "Clinical review of allostasis and the costs of chronic stress mediators.",
        "study_type": "systematic-review",
        "population": "Human clinical and epidemiological literature",
        "sample_size": None,
        "findings": "Stress mediators are adaptive acutely and can become damaging when chronically activated.",
        "limitations": "Broad clinical review; individual risk varies widely.",
        "evidence_strength": "high",
        "url": "https://pubmed.ncbi.nlm.nih.gov/9428819/",
    },
    {
        "title": "On the relationship between emotion and cognition",
        "year": 2008,
        "journal": "Nature Reviews Neuroscience",
        "doi": "10.1038/nrn2317",
        "pmid": "18209732",
        "abstract": "Argues that emotion and cognition are integrated and implemented in distributed networks.",
        "study_type": "theoretical",
        "population": "Neuroscience literature",
        "sample_size": None,
        "findings": "Single-region emotion maps are inadequate; affective and cognitive processes interact widely.",
        "limitations": "Theoretical synthesis rather than a single experiment.",
        "evidence_strength": "moderate",
        "url": "https://pubmed.ncbi.nlm.nih.gov/18209732/",
    },
    {
        "title": "Emotion circuits in the brain",
        "year": 2000,
        "journal": "Annual Review of Neuroscience",
        "doi": "10.1146/annurev.neuro.23.1.155",
        "pmid": "10845062",
        "abstract": "Review of neural circuits implicated in emotion, with substantial discussion of amygdala-related threat processing.",
        "study_type": "systematic-review",
        "population": "Mostly animal with human notes",
        "sample_size": None,
        "findings": "Specific circuits contribute to defensive and emotional processing; the review is often over-simplified in popular accounts.",
        "limitations": "Easy to misread as 'amygdala = fear' in humans.",
        "evidence_strength": "high",
        "url": "https://pubmed.ncbi.nlm.nih.gov/10845062/",
    },
    {
        "title": "Working memory: looking back and looking forward",
        "year": 2003,
        "journal": "Nature Reviews Neuroscience",
        "doi": "10.1038/nrn1201",
        "pmid": "14523382",
        "abstract": "Review of the working-memory construct and its development.",
        "study_type": "systematic-review",
        "population": "Cognitive neuroscience and psychology",
        "sample_size": None,
        "findings": "Working memory is a limited, multi-component workspace central to control and thought.",
        "limitations": "Models continue to evolve; capacity numbers are often over-quoted.",
        "evidence_strength": "high",
        "url": "https://pubmed.ncbi.nlm.nih.gov/14523382/",
    },
    {
        "title": "Prospect Theory: An Analysis of Decision under Risk",
        "year": 1979,
        "journal": "Econometrica",
        "doi": "10.2307/1914185",
        "pmid": None,
        "abstract": "Describes how people evaluate prospective outcomes relative to a reference point, with loss aversion and nonlinear probability weighting.",
        "study_type": "experimental",
        "population": "Human choice experiments",
        "sample_size": None,
        "findings": "Choices systematically depart from expected-utility predictions in patterned ways.",
        "limitations": "Laboratory choices; not a theory of every life decision.",
        "evidence_strength": "high",
        "url": "https://doi.org/10.2307/1914185",
    },
    {
        "title": "The emerging field of emotion regulation: An integrative review",
        "year": 1998,
        "journal": "Review of General Psychology",
        "doi": "10.1037/1089-2680.2.3.271",
        "pmid": None,
        "abstract": "Introduces a process model of emotion regulation spanning situation, attention, appraisal, and response.",
        "study_type": "theoretical",
        "population": "Psychological literature",
        "sample_size": None,
        "findings": "Regulation can be described as a sequence of intervention points with different costs and effects.",
        "limitations": "Framework paper; later experimental work qualifies strategy effectiveness by context.",
        "evidence_strength": "moderate",
        "url": "https://doi.org/10.1037/1089-2680.2.3.271",
    },
]

ACCURACY_RULES = [
    {"pattern": "dopamine causes happiness", "kind": "myth", "correction": "Dopamine is more about wanting and prediction than pleasure."},
    {"pattern": "amygdala controls fear", "kind": "myth", "correction": "Threat processing is distributed; the amygdala is not a fear center in the pop sense."},
    {"pattern": "your serotonin is low", "kind": "overclaim", "correction": "Individual serotonin cannot be inferred from a conversation."},
    {"pattern": "90% unused", "kind": "myth", "correction": "The 10% brain myth is false."},
    {"pattern": "left brain right brain personality", "kind": "myth", "correction": "Hemispheric personality types are not a serious model."},
    {"pattern": "rewire your brain in 21 days", "kind": "myth", "correction": "Plasticity is real; 21-day rewiring guarantees are not."},
    {"pattern": "trauma permanently changes your brain", "kind": "overclaim", "correction": "Stress can be associated with change; permanent single-fate claims are not accurate."},
]
