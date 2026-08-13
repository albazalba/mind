export type TopicPage = {
  slug: string;
  title: string;
  kicker: string;
  definition: string;
  summary: string;
  sections: { heading: string; body: string }[];
  faqs: { q: string; a: string }[];
  related: string[];
  cluster: "neuroscience" | "psychology" | "clinical" | "behavioral" | "cognitive";
};

export const TOPICS: TopicPage[] = [
  {
    slug: "neuroscience",
    title: "Neuroscience",
    kicker: "Systems, not slogans",
    definition:
      "Neuroscience studies how nervous systems generate sensation, prediction, action, and experience. It does not license claims about a particular person's unmeasured brain.",
    summary:
      "Use neuroscience to understand possible mechanisms — reward prediction, control under stress, sleep-dependent memory — and to reject myths that collapse the brain into one chemical or one region.",
    sections: [
      {
        heading: "What this field can say",
        body: "Group studies can link classes of experience to distributed networks, neuromodulators, and body-brain loops. They can rank how well a mechanism is established. They cannot see your dopamine, diagnose you from a paragraph, or prove that a single region is 'causing' your Tuesday.",
      },
      {
        heading: "How MIND uses it",
        body: "When a conversation touches motivation, fear, attention, or sleep, the system retrieves curated concepts and only cites papers that have a DOI or PMID. Speculative frameworks such as some popular predictive-processing stories are labeled as limited.",
      },
    ],
    faqs: [
      {
        q: "Can an app read my brain?",
        a: "No. Language about systems is educational. It is not imaging, bloodwork, or a clinical exam.",
      },
    ],
    related: ["stress", "memory", "attention", "sleep-and-the-brain", "reward"],
    cluster: "neuroscience",
  },
  {
    slug: "psychology",
    title: "Psychology",
    kicker: "Process before label",
    definition:
      "Psychology describes thoughts, emotions, learning, development, and social life. The useful unit here is a pattern — not a personality verdict.",
    summary:
      "Cognitive, behavioral, social, and developmental ideas help explain why a loop continues: what is predicted, what is avoided, what is reinforced.",
    sections: [
      {
        heading: "Patterns, not diagnoses",
        body: "MIND will not tell you that you have a disorder. It will name processes such as rumination, avoidance, or present bias when they fit the words you used, and it will keep them hypothetical.",
      },
      {
        heading: "Frameworks as lenses",
        body: "CBT, ACT, behavioral activation, and others appear only as 'this pattern resembles problems often addressed in…' — never as 'you have CBT issues.'",
      },
    ],
    faqs: [
      {
        q: "Is this therapy?",
        a: "No. It is education and structured reflection. Licensed care is a different relationship, with duty, assessment, and accountability this product does not have.",
      },
    ],
    related: ["cognitive-biases", "motivation", "emotional-regulation", "habit-formation"],
    cluster: "psychology",
  },
  {
    slug: "brain-and-behavior",
    title: "Brain and behavior",
    kicker: "The product question",
    definition:
      "Behavior is what can be seen. The brain is a set of learning and control systems that make some behaviors cheap and others expensive. Connecting the two without cartoon anatomy is the point of this site.",
    summary:
      "A cue arrives. A prediction is made. The body shifts. An action buys relief or reward. That payoff teaches the next repetition.",
    sections: [
      {
        heading: "The loop",
        body: "Most 'why do I keep doing this' questions are learning questions. Insight that ignores the first reinforcing minutes will usually lose to the habit.",
      },
    ],
    faqs: [
      {
        q: "Where should I start?",
        a: "Describe one recent episode in concrete terms, or open Explain My Brain and walk the chain from trigger to reinforcement.",
      },
    ],
    related: ["habit-formation", "learning", "reward", "stress"],
    cluster: "neuroscience",
  },
  {
    slug: "cognitive-biases",
    title: "Cognitive biases",
    kicker: "Shortcuts with side effects",
    definition:
      "Systematic ways judgment departs from a textbook rational model. Names are tools for slowing a thought, not insults.",
    summary:
      "Confirmation, availability, catastrophizing, and mind-reading show up often in sticky thoughts. Many biases are adaptations that misfire in evaluative modern environments.",
    sections: [
      {
        heading: "How to use a bias name",
        body: "Prefer 'this prediction may be using a shortcut' over 'I am irrational.' Then ask what evidence is missing.",
      },
    ],
    faqs: [
      {
        q: "Does knowing biases remove them?",
        a: "Usually not by itself. Naming can create a pause. The pause is the intervention.",
      },
    ],
    related: ["decision-making", "attention", "anxiety"],
    cluster: "psychology",
  },
  {
    slug: "memory",
    title: "Memory",
    kicker: "Several systems, not a vault",
    definition:
      "Encoding, storage, and retrieval across working, episodic, semantic, and procedural systems. Emotion and stress change what is prioritized.",
    summary:
      "Painful social events stay available because they were important, unfinished, or rehearsed — not because a memory is a file that insight can delete.",
    sections: [
      {
        heading: "Emotional memory",
        body: "Arousal can bias encoding. Replay can keep material in working memory. Reconsolidation is a real research topic and an easy place for self-help to overclaim.",
      },
    ],
    faqs: [
      {
        q: "Can I erase someone from memory?",
        a: "No responsible system will promise that. You can change rehearsal, meaning, and what the memory is allowed to decide.",
      },
    ],
    related: ["sleep-and-the-brain", "stress", "rumination"],
    cluster: "neuroscience",
  },
  {
    slug: "attention",
    title: "Attention",
    kicker: "A competition, not a virtue",
    definition:
      "Processes that select some information for deeper work. Salient, novel, and reward-predictive cues often win, especially when control is taxed.",
    summary:
      "Feeds are engineered for capture. Sleep loss and stress make capture cheaper. That is a design and systems problem before it is a character problem.",
    sections: [
      {
        heading: "Control is costly",
        body: "Holding a delayed academic reward against a variable social reward is expensive work. Reduce cues before demanding more virtue.",
      },
    ],
    faqs: [
      {
        q: "Is this ADHD?",
        a: "This site will not say. Difficulty focusing has many contributors. Assessment belongs with a clinician when impairment is significant.",
      },
    ],
    related: ["executive-function", "sleep-and-the-brain", "habit-formation"],
    cluster: "cognitive",
  },
  {
    slug: "stress",
    title: "Stress",
    kicker: "Adaptive, then expensive",
    definition:
      "The brain and body's response to demand or threat, including autonomic and HPA cascades. Protective in bursts; costly when unremitting.",
    summary:
      "Acute stress can sharpen some responses and impair flexible control. Chronic stress is linked to sleep, memory, and mood changes — with large individual differences. A conversation cannot read your cortisol.",
    sections: [
      {
        heading: "Brain mechanisms of stress",
        body: "Appraisal systems recruit autonomic and neuroendocrine output. Prefrontal control can be less available. Habit and threat circuitry can weigh more. This is group-level science, not your scan.",
      },
      {
        heading: "Stress and memory",
        body: "Timing matters. Arousal can stamp some events and scramble working memory for others. Chronic load often shows up as ordinary forgetfulness and poorer sleep, which then worsens control.",
      },
      {
        heading: "Stress and sleep",
        body: "The relationship is bidirectional. Pre-sleep cognitive arousal and late information intake compete with sleep pressure.",
      },
      {
        heading: "Stress and decision making",
        body: "Under load, people often prefer immediate relief and familiar options. That is not stupidity. It is a shift in what the control system can afford.",
      },
    ],
    faqs: [
      {
        q: "What is allostasis?",
        a: "McEwen's term for achieving stability through change. Mediators that protect in the short run can contribute to wear if they never stand down.",
      },
    ],
    related: ["hpa-axis", "sleep-and-the-brain", "anxiety", "memory", "decision-making"],
    cluster: "neuroscience",
  },
  {
    slug: "anxiety",
    title: "Anxiety",
    kicker: "A prediction with a body",
    definition:
      "Future-oriented apprehension with thought, physiology, and behavior. The word names an experience. It does not automatically name a disorder.",
    summary:
      "Anxiety often pairs a threat forecast with arousal and a move that reduces uncertainty now — checking, avoiding, rehearsing — which can preserve the forecast later.",
    sections: [
      {
        heading: "What psychology says",
        body: "Avoidance and safety behaviors are excellent short-term tools and costly long-term teachers. Several clinical literatures support carefully designed exposure and cognitive work; that is not a self-assigned protocol.",
      },
    ],
    faqs: [
      {
        q: "Is this site treating my anxiety?",
        a: "No. It can explain mechanisms and suggest tiny experiments. Care, medication, and diagnosis are clinical acts.",
      },
    ],
    related: ["fear", "worry", "avoidance", "interoception", "stress"],
    cluster: "clinical",
  },
  {
    slug: "motivation",
    title: "Motivation",
    kicker: "Computed, not bestowed",
    definition:
      "Processes that initiate and energize action: value, expectancy, effort, identity, and mood.",
    summary:
      "Waiting to feel ready often waits forever. High standards raise the cost of starting. Fatigue changes the computation. None of that is a personal dopamine reading.",
    sections: [
      {
        heading: "Action before appetite",
        body: "Behavioral activation takes seriously the idea that contact with valued activity can restore some willingness. The first unit should be almost embarrassingly small.",
      },
    ],
    faqs: [
      {
        q: "Is low motivation a chemical imbalance?",
        a: "Sometimes medical causes exist and deserve a clinician. A website cannot establish that. Many everyday collapses of motivation are about cost, delay, sleep, and meaning.",
      },
    ],
    related: ["reward", "procrastination", "sleep-and-the-brain"],
    cluster: "psychology",
  },
  {
    slug: "habit-formation",
    title: "Habit formation",
    kicker: "Cue, response, payoff",
    definition:
      "Repetition in a stable context shifts control from a freshly computed goal toward a cued response.",
    summary:
      "Habits are efficient. They also ignore your new identity statement. Change the first ten seconds more often than you change your self-description.",
    sections: [
      {
        heading: "Why insight fails",
        body: "The cue is still on the desk. The payoff still arrives in under a minute. Wood's habit review is a good antidote to motivational speeches.",
      },
    ],
    faqs: [
      {
        q: "How long to form a habit?",
        a: "There is no serious universal number. Context stability and repetition matter more than a 21-day slogan.",
      },
    ],
    related: ["learning", "reward", "procrastination"],
    cluster: "behavioral",
  },
  {
    slug: "emotional-regulation",
    title: "Emotional regulation",
    kicker: "A sequence, not a personality",
    definition:
      "Changing an emotion's trajectory via situation, attention, meaning, or response.",
    summary:
      "Gross's process model is still a clear map. Some strategies cost more than others, and context decides which is wise.",
    sections: [
      {
        heading: "What to try noticing",
        body: "Where in the sequence do you usually intervene — leaving the room, rumination, reappraisal, or clamping the face? That location is more useful than a global 'I am bad at feelings.'",
      },
    ],
    faqs: [
      {
        q: "Is suppression always bad?",
        a: "No. It can be skilled in the short run and expensive as a sole lifestyle.",
      },
    ],
    related: ["emotion", "anxiety", "stress"],
    cluster: "psychology",
  },
  {
    slug: "sleep-and-the-brain",
    title: "Sleep and the brain",
    kicker: "An active state",
    definition:
      "Sleep supports memory, affective processing, and next-day control. It is not wasted time.",
    summary:
      "If focus, craving, and irritability worsen together, ask about sleep before inventing a new personality theory.",
    sections: [
      {
        heading: "What is well established",
        body: "Restriction impairs attention. Sleep is implicated in memory consolidation. The popular literature sometimes outruns the reviews — including some well-known public books.",
      },
    ],
    faqs: [
      {
        q: "Should I try a sleep experiment here?",
        a: "Protecting the last 40 minutes from new evaluative information is a reasonable behavioral test. Chronic insomnia often belongs with a clinician, ideally someone who knows CBT-I.",
      },
    ],
    related: ["attention", "memory", "stress", "emotional-regulation"],
    cluster: "neuroscience",
  },
  {
    slug: "decision-making",
    title: "Decision making",
    kicker: "Value under uncertainty",
    definition:
      "Selecting actions when outcomes are delayed, social, or poorly known. Prospect theory remains a landmark: losses and gains are not psychologically symmetric.",
    summary:
      "Indecision is often threat management. The mind is not a broken calculator; it is protecting against a particular kind of error.",
    sections: [
      {
        heading: "What psychology says",
        body: "Framing, delay, and effort change choice. Perfectionistic cost can make any option look like a possible humiliation, which freezes the system.",
      },
    ],
    faqs: [
      {
        q: "How do I decide faster?",
        a: "Separate reversible from irreversible choices. For reversible ones, run a small experiment instead of seeking a feeling of certainty.",
      },
    ],
    related: ["cognitive-biases", "anxiety", "motivation"],
    cluster: "cognitive",
  },
  {
    slug: "relationships-and-psychology",
    title: "Relationships and psychology",
    kicker: "Other minds, unfinished models",
    definition:
      "People are the most complex objects we predict. Attachment, rejection, and repair shape those predictions. Pop quizzes that assign a lifelong type are not the science.",
    summary:
      "Someone who mattered can leave an open social question. The mind keeps simulating to close it. That is not weakness. It is unfinished prediction plus memory plus sometimes attachment.",
    sections: [
      {
        heading: "What not to do here",
        body: "This product will not assign an attachment style as an identity. It will not tell you to stay or leave. If there is abuse or danger, safety outranks analysis.",
      },
    ],
    faqs: [
      {
        q: "Why does rejection hurt?",
        a: "Social evaluation is a high-priority cue. Research on social pain is real and also easy to over-literalize. The hurt can be intense without being a diagnosis.",
      },
    ],
    related: ["attachment", "social-cognition", "rumination", "emotion"],
    cluster: "psychology",
  },
  {
    slug: "rumination",
    title: "Rumination",
    kicker: "A use of attention",
    definition:
      "Repetitive, passive focus on distress and its meanings, often past-oriented, without moving into a next step.",
    summary:
      "Rumination is a process with a substantial evidence base as a maintaining factor for low mood. It is not a diagnosis and not the same as concrete reflection.",
    sections: [
      {
        heading: "Why it continues",
        body: "It can feel like the only way to settle an unanswered question. It can also postpone feeling. Both payoffs teach the next loop.",
      },
    ],
    faqs: [
      {
        q: "Is all thinking about a problem rumination?",
        a: "No. Concrete, time-bounded problem-solving is a different use of the same machinery.",
      },
    ],
    related: ["worry", "attention", "depression-adjacent"],
    cluster: "psychology",
  },
];

export const TOPIC_MAP = Object.fromEntries(TOPICS.map((t) => [t.slug, t]));

export const SEO_PATHS = TOPICS.map((t) => `/${t.slug}`);
