import type { KnowledgeTopic } from "./types";

const DATES = { published: "2026-08-11", updated: "2026-08-14", reviewed: "2026-08-14" } as const;

export const PSYCHOLOGY_TOPICS: KnowledgeTopic[] = [
  {
    cluster: "psychology",
    slug: "",
    kind: "pillar",
    title: "Psychology",
    metaTitle: "Psychology: Patterns of Thought, Emotion, and Learning",
    metaDescription:
      "Psychology on MIND names processes — rumination, avoidance, reinforcement — not diagnoses. How cognitive, behavioral, and social lenses work.",
    intent: "informational",
    kicker: "Process before label",
    shortAnswer:
      "Psychology describes thoughts, emotions, learning, development, and social life. The useful unit here is a pattern, not a personality verdict. MIND will not tell you that you have a disorder. It will name processes such as rumination or avoidance when they fit the words you used, and keep them hypothetical.",
    shortDefinition:
      "The scientific study of mind and behavior, used here as a set of process-level lenses rather than as a clinic.",
    overview:
      "Cognitive, behavioral, social, and developmental ideas help explain why a loop continues: what is predicted, what is avoided, what is reinforced. Frameworks such as CBT appear only as “this pattern resembles problems often addressed in…” — never as “you have CBT issues.”",
    simpleTerms:
      "Psychology is a toolbox for describing what the mind is doing. A name for a process can slow a thought. A name for a disease is a clinical act this product does not perform.",
    scientificExplanation:
      "Constructs are validated in research programs with measures, experiments, and sometimes trials. Meta-analytic evidence for CBT, for example, is about clinical protocols in trials — not about a website assigning you a treatment.",
    psychologyPerspective:
      "Prefer verbs: avoiding, rehearsing, discounting the future. Prefer them over identities.",
    neurosciencePerspective:
      "When a construct has a plausible mechanism (stress and control, sleep and affect), we say so and cite the review. We do not collapse psychology into cartoon anatomy.",
    whatResearchShows:
      "There is substantial evidence for processes such as rumination as a maintaining factor, for habit learning, for emotion-regulation strategies as a sequence, and for CBT efficacy in trials.",
    whatResearchDoesNotProve:
      "That reading this page is therapy, or that a matching word in your journal is a diagnosis.",
    whatRemainsUncertain:
      "Which process is primary in a given life is an assessment question. Web text is not assessment.",
    practicalImplications:
      "Describe one recent episode in concrete terms. Name the payoff in the first two minutes. That is psychology you can use without a label.",
    mechanisms: ["learning", "attention", "appraisal", "reinforcement", "social prediction"],
    related: [
      { cluster: "psychology", slug: "cognitive-psychology" },
      { cluster: "psychology", slug: "behavioral-psychology" },
      { cluster: "psychology", slug: "social-psychology" },
      { cluster: "neuroscience", slug: "" },
      { cluster: "research", slug: "psychology" },
    ],
    papers: ["hofmann2012", "nolenshoeksema2000", "gross1998", "wood2016"],
    faqs: [
      {
        q: "Is this therapy?",
        a: "No. It is education and structured reflection. Licensed care is a different relationship, with duty, assessment, and accountability this product does not have.",
      },
    ],
    ...DATES,
  },
  {
    cluster: "psychology",
    slug: "cognitive-psychology",
    kind: "concept",
    title: "Cognitive psychology",
    metaTitle: "Cognitive Psychology: Attention, Memory, and Mental Shortcuts",
    metaDescription:
      "How cognitive psychology explains thought as limited computation: working memory, attention, biases, and why insight is not enough.",
    intent: "informational",
    kicker: "Limited computation",
    shortAnswer:
      "Cognitive psychology treats the mind as a set of limited processes: attention, working memory, long-term memory, and decision shortcuts. Those limits explain why sticky thoughts feel mandatory and why “just think differently” often fails without changing the load.",
    shortDefinition:
      "The study of mental processes that select, hold, transform, and retrieve information.",
    overview:
      "You cannot hold everything. So the system selects. What it selects feels like reality. Biases are often adaptations that misfire in evaluative modern environments.",
    simpleTerms:
      "Your mind has a small desk. Whatever is on the desk runs the next hour. Cognitive psychology studies the desk, the filing cabinet, and the shortcuts.",
    scientificExplanation:
      "Working-memory models and attention research are core. Prospect theory sits at the decision edge. Rumination is a way of occupying the desk with distress.",
    whatResearchShows:
      "Capacity limits and patterned decision biases are among the most replicated ideas in the field.",
    whatResearchDoesNotProve:
      "That knowing the names of biases removes them.",
    whatRemainsUncertain:
      "How to train transferrable “debiasing” in messy life remains harder than laboratory demonstrations.",
    practicalImplications:
      "Offload the desk: write, time-box, reduce cues. Name a shortcut only to create a pause.",
    mechanisms: ["working memory", "selection", "heuristics"],
    related: [
      { cluster: "psychology", slug: "cognitive-biases" },
      { cluster: "psychology", slug: "memory" },
      { cluster: "neuroscience", slug: "attention" },
      { cluster: "psychology", slug: "decision-making" },
    ],
    papers: ["baddeley2003", "kahneman1979"],
    faqs: [
      {
        q: "Does knowing biases remove them?",
        a: "Usually not by itself. Naming can create a pause. The pause is the intervention.",
      },
    ],
    ...DATES,
  },
  {
    cluster: "psychology",
    slug: "behavioral-psychology",
    kind: "concept",
    title: "Behavioral psychology",
    metaTitle: "Behavioral Psychology: Cues, Actions, and What Gets Reinforced",
    metaDescription:
      "Behavior is shaped by what happens next. How reinforcement, avoidance, and context explain loops that insight cannot talk out of existence.",
    intent: "practical",
    kicker: "Consequences teach",
    shortAnswer:
      "Behavioral psychology asks what the action buys in the next minutes. Relief, attention, delay of a feared task — those are reinforcers. If a loop continues, something is paying. Insight that ignores the payoff usually loses.",
    shortDefinition:
      "The study of how behavior is acquired and maintained by antecedents and consequences.",
    overview:
      "Avoidance is an excellent short-term tool. It is also an expensive teacher. Habit research adds that stable contexts make the action cheaper over time.",
    simpleTerms:
      "If doing X makes an unpleasant feeling drop quickly, you will do X again. That is not mystery. It is learning.",
    scientificExplanation:
      "Reinforcement, extinction, and context-response habits are the backbone. Clinical CBT packages include behavioral pieces; trial efficacy is not a DIY protocol.",
    whatResearchShows:
      "Habit reviews and clinical CBT meta-analyses both take learning seriously, at different levels of evidence.",
    whatResearchDoesNotProve:
      "That every human problem is a simple rat-lever story, or that you should run exposure on yourself from a webpage.",
    whatRemainsUncertain:
      "Complex social reinforcers are harder to see than a pellet.",
    practicalImplications:
      "Name the two-minute payoff. Change the first action or the cue. Keep experiments tiny and reversible.",
    mechanisms: ["reinforcement", "avoidance learning", "context"],
    related: [
      { cluster: "psychology", slug: "habits" },
      { cluster: "neuroscience", slug: "habits" },
      { cluster: "brain-and-behavior", slug: "why-we-avoid-things" },
      { cluster: "brain-and-behavior", slug: "why-we-procrastinate" },
    ],
    papers: ["wood2016", "hofmann2012"],
    faqs: [
      {
        q: "Is this just willpower?",
        a: "No. Willpower is a folk name for expensive control. Behavior analysis asks what is being reinforced instead.",
      },
    ],
    ...DATES,
  },
  {
    cluster: "psychology",
    slug: "social-psychology",
    kind: "concept",
    title: "Social psychology",
    metaTitle: "Social Psychology: Other Minds, Status, and Unfinished Predictions",
    metaDescription:
      "People are the most complex objects we predict. How rejection, evaluation, and attachment-shaped expectations work — without pop type quizzes.",
    intent: "exploratory",
    kicker: "Other minds",
    shortAnswer:
      "Social psychology studies how people think about, influence, and relate to others. Someone who mattered can leave an open social question. The mind keeps simulating to close it. That is unfinished prediction plus memory — not proof of a lifelong type from a quiz.",
    shortDefinition:
      "Thought, feeling, and behavior in the actual or imagined presence of others.",
    overview:
      "Social evaluation is a high-priority cue. Research on social pain is real and also easy to over-literalize. This product will not assign an attachment style as an identity. It will not tell you to stay or leave. If there is abuse or danger, safety outranks analysis.",
    simpleTerms:
      "Your brain treats people as high-stakes puzzles. Unfinished puzzles keep running. That can hurt a lot without being a diagnosis.",
    scientificExplanation:
      "Social cognition, status, and belonging are core themes. Attachment research is a developmental literature often flattened into four internet types.",
    whatResearchShows:
      "Social evaluation matters. Emotion-cognition integration implies social events are not “just thoughts.”",
    whatResearchDoesNotProve:
      "A pop quiz result as your fate, or that rejection “lights up the same pain regions” as a license for any clinical claim.",
    whatRemainsUncertain:
      "How to separate grief, rumination, and attachment dynamics without a relationship history taken by a skilled human.",
    practicalImplications:
      "Describe the unfinished question. Limit rehearsal windows. Safety first if there is harm.",
    mechanisms: ["social prediction", "evaluation", "belonging"],
    related: [
      { cluster: "psychology", slug: "attachment" },
      { cluster: "brain-and-behavior", slug: "why-rejection-hurts" },
      { cluster: "brain-and-behavior", slug: "why-we-ruminate" },
      { cluster: "psychology", slug: "emotional-regulation" },
    ],
    papers: ["pessoa2008", "nolenshoeksema2000"],
    faqs: [
      {
        q: "Why does rejection hurt?",
        a: "Social evaluation is a high-priority cue. The hurt can be intense without being a diagnosis. See the dedicated question page for a fuller account.",
      },
    ],
    ...DATES,
  },
  {
    cluster: "psychology",
    slug: "emotional-regulation",
    kind: "concept",
    title: "Emotional regulation",
    metaTitle: "Emotional Regulation: A Sequence, Not a Personality",
    metaDescription:
      "Gross’s process model maps where you can intervene in an emotion: situation, attention, meaning, response. Context decides which move is wise.",
    intent: "practical",
    kicker: "A sequence, not a personality",
    shortAnswer:
      "Emotional regulation is changing an emotion’s trajectory via situation, attention, meaning, or response. Gross’s process model is still a clear map. Some strategies cost more than others, and context decides which is wise. Suppression is not always bad; it is expensive as a sole lifestyle.",
    shortDefinition:
      "Processes that influence which emotions we have, when we have them, and how they are experienced or expressed.",
    overview:
      "Where in the sequence do you usually intervene — leaving the room, rumination, reappraisal, or clamping the face? That location is more useful than a global “I am bad at feelings.”",
    simpleTerms:
      "You can change the situation, what you look at, the story you tell, or what you do with the feeling in the body. Those are different jobs with different prices.",
    scientificExplanation:
      "Gross’s 1998 integrative review introduced a process model spanning situation, attention, appraisal, and response. Later experiments show strategy effectiveness depends on context — a limitation the original framework paper cannot settle alone.",
    whatResearchShows:
      "Regulation can be described as intervention points with different costs and effects.",
    whatResearchDoesNotProve:
      "That one strategy is always healthy, or that you have a personality defect if you suppress in a meeting.",
    whatRemainsUncertain:
      "Which strategy fits which emotion in which culture and relationship is still being mapped.",
    practicalImplications:
      "Notice your default move. Experiment with an earlier move (situation or attention) when rumination is the current tool.",
    mechanisms: ["situation selection", "attentional deployment", "reappraisal", "response modulation"],
    related: [
      { cluster: "neuroscience", slug: "emotion" },
      { cluster: "psychology", slug: "cognitive-psychology" },
      { cluster: "brain-and-behavior", slug: "why-we-overthink" },
      { cluster: "neuroscience", slug: "stress" },
    ],
    papers: ["gross1998", "pessoa2008"],
    faqs: [
      {
        q: "Is suppression always bad?",
        a: "No. It can be skilled in the short run and expensive as a sole lifestyle.",
      },
    ],
    ...DATES,
  },
  {
    cluster: "psychology",
    slug: "motivation",
    kind: "concept",
    title: "Motivation",
    metaTitle: "Motivation: Value, Expectancy, Effort — Not a Gift",
    metaDescription:
      "Motivation is computed from value, delay, effort, sleep, and meaning. Why waiting to feel ready often waits forever.",
    intent: "explanatory",
    kicker: "Computed, not bestowed",
    shortAnswer:
      "Motivation is not a mood that arrives before action. It is a computation: value, expectancy, effort, identity, and current state. Waiting to feel ready often waits forever. High standards raise the cost of starting. Fatigue changes the numbers. None of that is a personal dopamine reading.",
    shortDefinition:
      "Processes that initiate and energize action: value, expectancy, effort, and mood.",
    overview:
      "Behavioral activation takes seriously the idea that contact with valued activity can restore some willingness. The first unit should be almost embarrassingly small. Reward research explains why cues pull even when pleasure is low.",
    simpleTerms:
      "You do not wait for motivation like weather. You change the cost of starting and the speed of a small payoff.",
    scientificExplanation:
      "Incentive salience and prediction error explain cue-driven wanting. Habit research explains why context beats pep talks. Sleep and stress change the computation.",
    whatResearchShows:
      "Wanting is separable from liking in reviews. Habits persist when goals change. Sleep affects next-day control.",
    whatResearchDoesNotProve:
      "A chemical-imbalance diagnosis from a website, or that you must “feel it” first.",
    whatRemainsUncertain:
      "Medical causes of low drive exist and deserve a clinician when impairment is significant.",
    practicalImplications:
      "Shrink the first step until it is too small to need a feeling. Pair it with a stable cue.",
    mechanisms: ["expectancy", "effort cost", "incentive salience", "mood"],
    related: [
      { cluster: "neuroscience", slug: "reward-system" },
      { cluster: "brain-and-behavior", slug: "why-we-lose-motivation" },
      { cluster: "brain-and-behavior", slug: "why-we-procrastinate" },
      { cluster: "neuroscience", slug: "sleep" },
    ],
    papers: ["berridge1998", "wood2016", "walker2009"],
    faqs: [
      {
        q: "Is low motivation a chemical imbalance?",
        a: "Sometimes medical causes exist and deserve a clinician. A website cannot establish that. Many everyday collapses of motivation are about cost, delay, sleep, and meaning.",
      },
    ],
    ...DATES,
  },
  {
    cluster: "psychology",
    slug: "attachment",
    kind: "concept",
    title: "Attachment",
    metaTitle: "Attachment: Developmental Patterns, Not an Internet Personality Type",
    metaDescription:
      "Attachment research describes how early care shapes expectations of others. What the idea is for — and why four-type quizzes overclaim.",
    intent: "informational",
    kicker: "Expectations of care",
    shortAnswer:
      "Attachment theory describes how people learn what to expect from close others. It is a developmental research tradition, not a four-box personality quiz. MIND will not assign you a type as an identity. Patterns of seeking, avoiding, or worrying in relationships can still be discussed as processes.",
    shortDefinition:
      "A framework for how humans regulate closeness and distress in relationships, shaped by learning history.",
    overview:
      "Useful: “I predict unavailability, so I either cling or withdraw.” Not useful: “I am an avoidant, therefore I cannot change.” Plasticity and new relationship evidence matter. Safety outranks analysis if there is abuse.",
    simpleTerms:
      "You learned, often early, what happens when you need someone. Those predictions can be sticky. They are not a tattoo.",
    scientificExplanation:
      "The developmental literature is large and contested in its popular form. This page stays conservative: expectations of others are learned; quizzes are not assessment.",
    whatResearchShows:
      "Social prediction and emotion regulation are real. We do not over-cite attachment measures we have not placed in the seed library.",
    whatResearchDoesNotProve:
      "That a viral quiz is valid clinical assessment, or that a type explains every conflict.",
    whatRemainsUncertain:
      "Adult attachment measurement and change with new relationships is an active research area.",
    practicalImplications:
      "Describe a specific bid for closeness and what you predicted. That is more precise than a label. Seek a clinician for trauma or unsafe relationships.",
    mechanisms: ["relational prediction", "proximity seeking", "distress regulation"],
    related: [
      { cluster: "psychology", slug: "social-psychology" },
      { cluster: "brain-and-behavior", slug: "why-rejection-hurts" },
      { cluster: "psychology", slug: "emotional-regulation" },
    ],
    papers: ["gross1998", "pessoa2008"],
    faqs: [
      {
        q: "Will MIND tell me my attachment style?",
        a: "No. It will not assign a lifelong type. It may describe a process in a specific episode if your words fit.",
      },
    ],
    ...DATES,
  },
  {
    cluster: "psychology",
    slug: "cognitive-biases",
    kind: "concept",
    title: "Cognitive biases",
    metaTitle: "Cognitive Biases: Shortcuts With Side Effects",
    metaDescription:
      "Biases are systematic shortcuts, not insults. Confirmation, availability, and loss aversion — and why naming them only creates a pause.",
    intent: "informational",
    kicker: "Shortcuts with side effects",
    shortAnswer:
      "Cognitive biases are systematic ways judgment departs from a textbook rational model. Names are tools for slowing a thought, not insults. Confirmation, availability, catastrophizing, and mind-reading show up often in sticky thoughts. Knowing the names rarely removes them by itself.",
    shortDefinition:
      "Patterned departures from a normative decision model, often arising from useful heuristics.",
    overview:
      "Prefer “this prediction may be using a shortcut” over “I am irrational.” Then ask what evidence is missing. Prospect theory is a landmark for loss-weighted choice, not a complete theory of your life.",
    simpleTerms:
      "Your mind uses rules of thumb because the world is too big. Some thumbs leave bruises in modern evaluation cultures.",
    scientificExplanation:
      "Kahneman and Tversky documented reference points, loss aversion, and nonlinear probability weighting in experiments. Later popular lists of dozens of biases vary in quality; we stay with well-established patterns.",
    whatResearchShows:
      "Laboratory choice systematically departs from expected-utility predictions in patterned ways.",
    whatResearchDoesNotProve:
      "That you are “dumb,” or that a bias name is a diagnosis.",
    whatRemainsUncertain:
      "How well each named bias travels from lab to a particular relationship argument.",
    practicalImplications:
      "Ask what would count as disconfirming evidence. For reversible choices, run a small test instead of collecting more anxiety.",
    mechanisms: ["heuristics", "loss aversion", "confirmation"],
    related: [
      { cluster: "psychology", slug: "cognitive-psychology" },
      { cluster: "psychology", slug: "decision-making" },
      { cluster: "neuroscience", slug: "decision-making" },
      { cluster: "brain-and-behavior", slug: "why-we-overthink" },
    ],
    papers: ["kahneman1979"],
    faqs: [
      {
        q: "Does knowing biases remove them?",
        a: "Usually not by itself. Naming can create a pause. The pause is the intervention.",
      },
    ],
    ...DATES,
  },
  {
    cluster: "psychology",
    slug: "habits",
    kind: "concept",
    title: "Habits (psychology)",
    metaTitle: "Habit Formation in Psychology: Context Beats Motivation Speeches",
    metaDescription:
      "Psychological habit is context-response learning. Why identity statements lose to the cue on the desk — and what to change instead.",
    intent: "practical",
    kicker: "The cue is still on the desk",
    shortAnswer:
      "In psychology, a habit is a response triggered by context after repetition. Your new identity statement does not automatically override the cue. Wood’s review is a good antidote to motivational speeches: change context and the first seconds of action.",
    shortDefinition:
      "Learned context-response associations that can continue when goals change.",
    overview:
      "This page is the psychological twin of the neuroscience habits page. Same literature, emphasis on behavior-change practice rather than circuits.",
    simpleTerms:
      "Same place, same time, same urge. That is the design. Redesign the place and the first move.",
    scientificExplanation:
      "Wood and Rünger summarize habit as context-response learning with implications for behavior change. Stress can make override harder.",
    whatResearchShows:
      "Repetition in stable contexts; persistence after goal shift.",
    whatResearchDoesNotProve:
      "A universal day-count. “Dopamine detox” as a measured protocol.",
    whatRemainsUncertain:
      "Complex lifestyle bundles (phones, work, relationships) are less clean than lab habits.",
    practicalImplications:
      "Pick one cue. Attach a tiny replacement action. Measure days of context, not feelings of becoming someone else.",
    mechanisms: ["context-response", "repetition", "goal conflict"],
    related: [
      { cluster: "neuroscience", slug: "habits" },
      { cluster: "psychology", slug: "behavioral-psychology" },
      { cluster: "brain-and-behavior", slug: "why-we-form-habits" },
    ],
    papers: ["wood2016", "arnsten2009"],
    faqs: [
      {
        q: "Why does insight fail?",
        a: "The cue is still on the desk. The payoff still arrives in under a minute. Learning outruns commentary.",
      },
    ],
    ...DATES,
  },
  {
    cluster: "psychology",
    slug: "memory",
    kind: "concept",
    title: "Memory (psychology)",
    metaTitle: "Memory in Psychology: Rehearsal, Meaning, and Why You Cannot Delete People",
    metaDescription:
      "Psychological memory is encoding, storage, retrieval, and rehearsal. Why rumination keeps events available — without erasure promises.",
    intent: "informational",
    kicker: "Rehearsal is practice",
    shortAnswer:
      "From a psychological angle, memory is what you encoded, what you retrieve, and what you keep practicing. Rumination is practice. Sleep and stress change the odds. No responsible system will promise to erase someone.",
    shortDefinition:
      "Cognitive processes of encoding, storage, and retrieval, including the effects of rehearsal and meaning.",
    overview:
      "Companion to the neuroscience memory page. Emphasis here: meaning-making, rumination, and the difference between concrete problem-solving and repetitive replay.",
    simpleTerms:
      "What you retell, you keep. What you sleep on, you sometimes settle. What you try to smash often stays.",
    scientificExplanation:
      "Working memory limits make replay costly. Nolen-Hoeksema’s work treats rumination as a response style that predicts later distress. Sleep reviews link rest to memory and affect.",
    whatResearchShows:
      "Rumination is associated with later distress in longitudinal work. Sleep supports memory functions in reviews.",
    whatResearchDoesNotProve:
      "Erasure. A personal trauma diagnosis from a webpage.",
    whatRemainsUncertain:
      "When replay is grief versus a maintaining rumination loop is a clinical distinction.",
    practicalImplications:
      "Time-box reflection. Write to offload. Protect sleep. Seek care if memories are traumatic and impairing.",
    mechanisms: ["rehearsal", "retrieval", "meaning"],
    related: [
      { cluster: "neuroscience", slug: "memory" },
      { cluster: "brain-and-behavior", slug: "why-we-ruminate" },
      { cluster: "psychology", slug: "cognitive-psychology" },
    ],
    papers: ["baddeley2003", "nolenshoeksema2000", "walker2009"],
    faqs: [
      {
        q: "Is thinking about a problem always rumination?",
        a: "No. Concrete, time-bounded problem-solving is a different use of the same machinery.",
      },
    ],
    ...DATES,
  },
  {
    cluster: "psychology",
    slug: "decision-making",
    kind: "concept",
    title: "Decision making (psychology)",
    metaTitle: "The Psychology of Decisions: Fear of Error, Delay, and Loss",
    metaDescription:
      "Indecision is often threat management. How loss aversion, delay, and perfectionistic cost freeze choice — and how to unstick reversible decisions.",
    intent: "practical",
    kicker: "Protecting against a particular error",
    shortAnswer:
      "Psychologically, many stuck decisions are not missing data. They are attempts to avoid a particular error — humiliation, loss, regret. Prospect theory helps explain why losses loom. Anxiety supplies the body. The move is to separate reversible from irreversible choices.",
    shortDefinition:
      "How people choose when outcomes are delayed, social, or poorly known.",
    overview:
      "Companion to the neuroscience decision page. Emphasis: perfectionism, social evaluation, and experiments instead of certainty.",
    simpleTerms:
      "If every option looks like a possible humiliation, the system freezes. That is protection, not stupidity.",
    scientificExplanation:
      "Loss aversion and reference points are experimental landmarks. Stress makes flexible control more expensive. Working memory cannot hold every branch.",
    whatResearchShows:
      "Patterned departures from textbook rationality; control costs under stress.",
    whatResearchDoesNotProve:
      "That faster is always better, or that you have a decision disorder.",
    whatRemainsUncertain:
      "Values conflicts (two genuine goods) are not solved by a heuristic name.",
    practicalImplications:
      "Label the feared error. If the choice is reversible, pick a small test with a review date.",
    mechanisms: ["loss aversion", "regret avoidance", "effort"],
    related: [
      { cluster: "neuroscience", slug: "decision-making" },
      { cluster: "psychology", slug: "cognitive-biases" },
      { cluster: "brain-and-behavior", slug: "why-we-avoid-things" },
      { cluster: "psychology", slug: "motivation" },
    ],
    papers: ["kahneman1979", "arnsten2009"],
    faqs: [
      {
        q: "How do I decide faster?",
        a: "Separate reversible from irreversible choices. For reversible ones, run a small experiment instead of seeking a feeling of certainty.",
      },
    ],
    ...DATES,
  },
];
