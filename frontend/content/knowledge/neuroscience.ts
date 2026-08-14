import type { KnowledgeTopic } from "./types";

const DATES = { published: "2026-08-11", updated: "2026-08-14", reviewed: "2026-08-14" } as const;

export const NEUROSCIENCE_TOPICS: KnowledgeTopic[] = [
  {
    cluster: "neuroscience",
    slug: "",
    kind: "pillar",
    title: "Neuroscience",
    metaTitle: "Neuroscience: How Nervous Systems Generate Experience",
    metaDescription:
      "A clear map of neuroscience for non-specialists: prediction, control, learning, and why a conversation is not a brain scan.",
    intent: "informational",
    kicker: "Systems, not slogans",
    shortAnswer:
      "Neuroscience studies how nervous systems generate sensation, prediction, action, and experience. Group studies can link classes of experience to networks and neuromodulators. They cannot read one person's unmeasured brain, diagnose from a paragraph, or collapse the mind into a single chemical.",
    shortDefinition:
      "Neuroscience is the study of nervous systems — cells, circuits, body-brain loops, and the behaviors they make cheap or expensive.",
    overview:
      "People reach for neuroscience when they want a mechanism, not a slogan. That is reasonable. It is also where popular writing most often overclaims. MIND uses neuroscience as a set of constrained models: reward prediction, control under stress, sleep-dependent memory, defensive circuits. Those models are educational. They are not imaging, bloodwork, or a clinical exam.",
    simpleTerms:
      "Your nervous system is a prediction-and-control machine sitting in a body. It learns what paid off last time. Neuroscience describes those systems in groups of people and animals. It does not give you a personal scan from text.",
    scientificExplanation:
      "Modern systems neuroscience emphasizes distributed networks rather than one-region stories. Reward learning, working memory, threat processing, and sleep-related consolidation are among the better-mapped domains. Even there, translation from animal electrophysiology or small human imaging samples to an individual life must stay conservative.",
    neurosciencePerspective:
      "Useful units include prediction error, neuromodulation, prefrontal control, and circuit-level defensive processing. Useless units include “my dopamine,” “left-brained,” and “90% unused.”",
    psychologyPerspective:
      "Psychological constructs — attention, habit, rumination, motivation — are the language of experience. Neuroscience can sometimes suggest why a construct is sticky. It does not replace the construct.",
    whatResearchShows:
      "Reviews of reward prediction, stress-prefrontal signalling, sleep and affect, and emotion circuits are part of MIND’s curated library. They support mechanism-level claims at the group level, with explicit limits.",
    whatResearchDoesNotProve:
      "No paper in this library licenses a claim about your dopamine, your amygdala, or a diagnosis. A citation is not a verdict.",
    whatRemainsUncertain:
      "How tightly any one everyday complaint maps onto a named circuit varies enormously. Human imaging is noisy. Popular books often outrun reviews.",
    practicalImplications:
      "Use neuroscience to reject myths and to ask better questions: what was predicted, what was reinforced, what taxed control, what about sleep. Then test a small change in the world, not a new identity.",
    mechanisms: ["prediction error", "neuromodulation", "prefrontal control", "defensive circuits", "sleep-dependent processing"],
    related: [
      { cluster: "neuroscience", slug: "brain" },
      { cluster: "neuroscience", slug: "memory" },
      { cluster: "neuroscience", slug: "stress" },
      { cluster: "psychology", slug: "" },
      { cluster: "research", slug: "neuroscience" },
    ],
    papers: ["schultz1997", "arnsten2009", "walker2009", "ledoux2000"],
    faqs: [
      {
        q: "Can an app read my brain?",
        a: "No. Language about systems is educational. It is not imaging, bloodwork, or a clinical exam.",
      },
      {
        q: "Why mention animal studies?",
        a: "Some of the strongest circuit evidence is not from human conversation. We say so, and we do not pretend it is your anatomy.",
      },
    ],
    ...DATES,
  },
  {
    cluster: "neuroscience",
    slug: "brain",
    kind: "concept",
    title: "The brain as a control system",
    metaTitle: "The Brain as a Control System, Not a Personality Map",
    metaDescription:
      "How to think about the brain without cartoon regions: prediction, control, body loops, and why pop hemispheric types fail.",
    intent: "informational",
    kicker: "Distributed, embodied",
    shortAnswer:
      "The brain is not a warehouse of personality traits sitting in labeled boxes. It is a set of learning and control systems, tightly coupled to the body, that make some actions cheap and others expensive. Region names are shorthand for circuits, not destinies.",
    shortDefinition:
      "A practical model of the brain for this site: prediction, valuation, control, and learning implemented in overlapping networks.",
    overview:
      "People often want a map: amygdala here, prefrontal there, dopamine everywhere. Maps help teaching. They become harmful when they turn into identity. Emotion and cognition are not sealed departments; they interact in distributed networks.",
    simpleTerms:
      "Think less “this blob is fear” and more “this network helps rank threats, this one holds a goal, this one learns what to want next.” The body is in the loop: heart, gut, sleep, hormones.",
    scientificExplanation:
      "Pessoa’s review of emotion and cognition argues against a clean split between affective and cognitive brain. LeDoux’s circuit work is often flattened into “amygdala equals fear,” which the literature does not support as a human personality claim.",
    neurosciencePerspective:
      "Useful: networks, neuromodulators, body-brain signalling. Not useful: left-brain/right-brain personality, 10% unused, a single chemical as the self.",
    whatResearchShows:
      "Circuit reviews show specialized contributions to defensive processing and integrative affective-cognitive work. That is not the same as a consumer brain scan.",
    whatResearchDoesNotProve:
      "You cannot locate a relationship problem in one nucleus from a paragraph of text.",
    whatRemainsUncertain:
      "How to map first-person experience onto network states in daily life remains an open scientific and philosophical problem.",
    practicalImplications:
      "When you notice a strong urge, ask which job the system is doing — threat, reward, control, sleep debt — before inventing a new personality theory.",
    mechanisms: ["distributed networks", "body-brain loops", "control vs habit"],
    related: [
      { cluster: "neuroscience", slug: "emotion" },
      { cluster: "neuroscience", slug: "reward-system" },
      { cluster: "neuroscience", slug: "neuroplasticity" },
      { cluster: "psychology", slug: "cognitive-psychology" },
    ],
    papers: ["pessoa2008", "ledoux2000"],
    faqs: [
      {
        q: "Is the amygdala the fear center?",
        a: "Threat processing involves specific circuits, including amygdala-related pathways in animal work. Calling the human amygdala “the fear center” is a popular oversimplification.",
      },
    ],
    ...DATES,
  },
  {
    cluster: "neuroscience",
    slug: "memory",
    kind: "concept",
    title: "Memory",
    metaTitle: "Memory: Working, Episodic, and Why Stress Changes What Sticks",
    metaDescription:
      "Memory is several systems, not a vault. How encoding, retrieval, sleep, and stress change what stays available — without erasure myths.",
    intent: "scientific",
    kicker: "Several systems, not a vault",
    shortAnswer:
      "Memory is not one filing cabinet. Working memory holds what you are doing now. Episodic memory stores events. Semantic memory stores facts. Emotion and stress change what is prioritized. Insight cannot delete a person from memory; it can change rehearsal and meaning.",
    shortDefinition:
      "Encoding, storage, and retrieval across working, episodic, semantic, and procedural systems.",
    overview:
      "Painful social events stay available because they were important, unfinished, or rehearsed — not because a memory is a file that a website can erase. Sleep supports consolidation. Stress can stamp some events and scramble working memory for others.",
    simpleTerms:
      "You have a small mental workspace and larger long-term stores. What you replay stays easy to retrieve. Sleep helps some of that settling. Stress changes the priority list.",
    scientificExplanation:
      "Baddeley’s working-memory framework treats the workspace as limited and multi-component — central to thought and control. Walker’s review links sleep to memory and affective processing. Timing of stress relative to encoding matters; it is not a single “stress ruins memory” rule.",
    neurosciencePerspective:
      "Consolidation and affective tagging are group-level findings. Reconsolidation is a real research topic and an easy place for self-help to overclaim.",
    psychologyPerspective:
      "Rumination is a use of attention that keeps material in working memory. That is one reason “just forget it” fails.",
    whatResearchShows:
      "Working memory is capacity-limited. Sleep restriction impairs cognitive and emotional functions in reviewed literature.",
    whatResearchDoesNotProve:
      "You cannot infer a reader’s hippocampal volume, nor promise erasure or a 21-day rewrite.",
    whatRemainsUncertain:
      "Which everyday forgetting is encoding failure, retrieval failure, sleep loss, or interference is often unclear without assessment.",
    practicalImplications:
      "Protect sleep before inventing a memory disorder. Reduce late rehearsal of evaluative material. Use writing to offload the workspace rather than to ruminate.",
    mechanisms: ["working memory", "consolidation", "emotional tagging", "retrieval"],
    related: [
      { cluster: "neuroscience", slug: "sleep" },
      { cluster: "neuroscience", slug: "stress" },
      { cluster: "neuroscience", slug: "attention" },
      { cluster: "psychology", slug: "memory" },
      { cluster: "brain-and-behavior", slug: "why-we-ruminate" },
      { cluster: "research", slug: "stress-and-memory" },
    ],
    papers: ["baddeley2003", "walker2009", "arnsten2009"],
    faqs: [
      {
        q: "Can I erase someone from memory?",
        a: "No responsible system will promise that. You can change rehearsal, meaning, and what the memory is allowed to decide.",
      },
      {
        q: "Why do I remember embarrassing moments so clearly?",
        a: "Arousal and social evaluation are high-priority cues. Replay then keeps them available. That is importance plus practice, not proof of a defect.",
      },
    ],
    ...DATES,
  },
  {
    cluster: "neuroscience",
    slug: "attention",
    kind: "concept",
    title: "Attention",
    metaTitle: "Attention: Why Salient Cues Win When Control Is Tired",
    metaDescription:
      "Attention is a competition, not a virtue. How salience, reward, sleep, and working memory explain capture — without diagnosing ADHD.",
    intent: "explanatory",
    kicker: "A competition, not a virtue",
    shortAnswer:
      "Attention is the set of processes that select some information for deeper work. Salient, novel, and reward-predictive cues often win, especially when sleep and control are taxed. Difficulty focusing has many contributors; this site will not diagnose ADHD.",
    shortDefinition:
      "Selection of information for working memory and action, under competition from salience and predicted reward.",
    overview:
      "Feeds are engineered for capture. Holding a delayed academic reward against a variable social reward is expensive work. Reduce cues before demanding more virtue.",
    simpleTerms:
      "Your focus is a crowded room. Bright, new, or maybe-rewarding things shout. When you are tired, the shouting is cheaper than the plan.",
    scientificExplanation:
      "Working memory is limited, so selection is mandatory. Stress signalling can impair prefrontal control in models, making capture more likely. Sleep loss impairs cognition and affect.",
    neurosciencePerspective:
      "Control is metabolically and computationally costly. Neuromodulators change gain. None of that is readable from a chat log.",
    psychologyPerspective:
      "Avoidance and checking also steal attention: they feel like solving uncertainty. That is a learning problem as much as a “focus” problem.",
    whatResearchShows:
      "Limited working memory, stress-control interactions, and sleep-cognition links are well reviewed. They explain vulnerability, not a personal diagnosis.",
    whatResearchDoesNotProve:
      "This page is not an ADHD assessment. Many medical, psychiatric, and situational causes of inattention exist.",
    whatRemainsUncertain:
      "How much of everyday “I can’t focus” is environment versus trait versus sleep is an empirical question for that person, not a webpage.",
    practicalImplications:
      "Make the first ten seconds of the task easier than the competing cue. Protect sleep. Treat phone proximity as a design problem.",
    mechanisms: ["selection", "working memory limit", "salience", "control cost"],
    related: [
      { cluster: "neuroscience", slug: "memory" },
      { cluster: "neuroscience", slug: "sleep" },
      { cluster: "neuroscience", slug: "decision-making" },
      { cluster: "psychology", slug: "cognitive-psychology" },
      { cluster: "brain-and-behavior", slug: "why-we-procrastinate" },
    ],
    papers: ["baddeley2003", "arnsten2009", "walker2009"],
    faqs: [
      {
        q: "Is this ADHD?",
        a: "This site will not say. Difficulty focusing has many contributors. Assessment belongs with a clinician when impairment is significant.",
      },
    ],
    ...DATES,
  },
  {
    cluster: "neuroscience",
    slug: "reward-system",
    kind: "concept",
    title: "Reward and dopamine",
    metaTitle: "Dopamine and Reward: Wanting, Learning, Not Happiness",
    metaDescription:
      "What dopamine research actually shows: prediction error and incentive salience — not a pleasure chemical you can read from a mood.",
    intent: "scientific",
    kicker: "Wanting is not liking",
    shortAnswer:
      "Dopamine is more about prediction and wanting than about pleasure. Classic primate work showed dopamine neurons reporting reward relative to expectation. Reviews separate incentive salience and learning from hedonic impact. A low mood is not a dopamine reading.",
    shortDefinition:
      "Reward learning systems that update predictions and assign incentive salience to cues — often discussed via dopamine, which is not “the happiness chemical.”",
    overview:
      "The phrase “dopamine hit” is marketing. Schultz, Dayan, and Montague linked phasic dopamine to prediction error. Berridge and Robinson argued dopamine is closer to wanting and some learning than to liking. Those papers do not measure your Tuesday.",
    simpleTerms:
      "Your brain learns what might be worth chasing. Cues that predicted a payoff get louder. That is not the same as enjoying the thing. It is also not a lab value from this website.",
    scientificExplanation:
      "Prediction-error signalling explains why unexpected rewards teach more than fully predicted ones, and why missing an expected reward stings. Incentive salience explains why cues can pull behavior even when pleasure is modest.",
    neurosciencePerspective:
      "Useful for habits, craving, and “why do I keep opening this.” Useless for diagnosing a chemical imbalance from text.",
    psychologyPerspective:
      "Immediate relief is a reward. Avoidance that reduces anxiety now teaches itself. That is behavioral psychology meeting reward learning.",
    whatResearchShows:
      "Animal electrophysiology and subsequent reviews support prediction-error and wanting/learning accounts over a simple pleasure-chemical story.",
    whatResearchDoesNotProve:
      "You cannot infer synaptic dopamine, addiction, or a prescription from a conversation.",
    whatRemainsUncertain:
      "Human mesolimbic function in everyday procrastination is inferred, not measured. Be honest about that gap.",
    practicalImplications:
      "Change the cue and the first payoff, not your mythology about dopamine detox. Make the valued action produce a faster, smaller completion signal.",
    mechanisms: ["prediction error", "incentive salience", "cue-triggered wanting"],
    related: [
      { cluster: "neuroscience", slug: "habits" },
      { cluster: "psychology", slug: "motivation" },
      { cluster: "brain-and-behavior", slug: "why-we-procrastinate" },
      { cluster: "brain-and-behavior", slug: "why-we-lose-motivation" },
    ],
    papers: ["schultz1997", "berridge1998"],
    faqs: [
      {
        q: "Does dopamine cause happiness?",
        a: "The better-supported story is wanting and prediction, not pleasure itself. Happiness is not a single neuromodulator.",
      },
    ],
    ...DATES,
  },
  {
    cluster: "neuroscience",
    slug: "stress",
    kind: "concept",
    title: "Stress",
    metaTitle: "Stress, the HPA Axis, and Why Control Gets Expensive",
    metaDescription:
      "Acute stress can protect; chronic stress mediators can cost. How prefrontal control, memory, and sleep interact — without reading your cortisol.",
    intent: "scientific",
    kicker: "Adaptive, then expensive",
    shortAnswer:
      "Stress is the brain and body’s response to demand or threat, including autonomic and HPA cascades. Protective in bursts, costly when unremitting. Acute load can sharpen some responses and impair flexible control. A conversation cannot read your cortisol.",
    shortDefinition:
      "Coordinated neural, autonomic, and endocrine responses to perceived demand, with short-term benefit and long-term cost if never stood down.",
    overview:
      "McEwen’s allostasis idea is still the cleanest public teaching: mediators that protect in the short run can contribute to wear if they never stand down. Arnsten’s review describes how stress signalling can impair prefrontal structure and function in models.",
    simpleTerms:
      "A burst of stress can help you deal with a real demand. If the alarm never ends, sleep, memory, and flexible thinking often get worse. That pattern is common. It is not a lab result about you personally.",
    scientificExplanation:
      "Appraisal systems recruit autonomic and neuroendocrine output. Prefrontal control can be less available; habit and threat circuitry can weigh more in experimental models. Timing matters for memory: arousal can stamp some events and scramble working memory for others.",
    neurosciencePerspective:
      "HPA language is educational. Do not treat “my cortisol” as something this product measured.",
    psychologyPerspective:
      "Under load, people often prefer immediate relief and familiar options. That is not stupidity. It is a shift in what the control system can afford.",
    whatResearchShows:
      "Clinical review supports adaptive-then-costly mediators. Circuit review supports prefrontal vulnerability under stress signalling in models.",
    whatResearchDoesNotProve:
      "Individual risk varies widely. This is not a diagnosis of a stress disorder.",
    whatRemainsUncertain:
      "Which everyday symptoms are sleep, mood, medical, or stress-mediator effects cannot be sorted from text alone.",
    practicalImplications:
      "Protect sleep. Shrink the first action. Treat late information intake as a control tax. Seek clinical care when impairment is large or physical symptoms need assessment.",
    mechanisms: ["HPA cascade", "autonomic arousal", "prefrontal impairment", "habit bias"],
    related: [
      { cluster: "neuroscience", slug: "sleep" },
      { cluster: "neuroscience", slug: "memory" },
      { cluster: "neuroscience", slug: "decision-making" },
      { cluster: "brain-and-behavior", slug: "why-we-get-anxious" },
      { cluster: "research", slug: "stress-and-memory" },
    ],
    papers: ["mcewen1998", "arnsten2009", "walker2009"],
    faqs: [
      {
        q: "What is allostasis?",
        a: "McEwen’s term for achieving stability through change. Mediators that protect in the short run can contribute to wear if they never stand down.",
      },
      {
        q: "Does stress destroy the hippocampus?",
        a: "Popular claims outrun what a website should say. Stress is associated with cognitive and affective costs; permanent single-fate anatomy claims are overclaims.",
      },
    ],
    ...DATES,
  },
  {
    cluster: "neuroscience",
    slug: "emotion",
    kind: "concept",
    title: "Emotion",
    metaTitle: "Emotion in the Brain: Circuits, Not a Single Fear Center",
    metaDescription:
      "Emotion is embodied evaluation, implemented in distributed networks. What circuit research shows — and why amygdala-as-fear is too simple.",
    intent: "informational",
    kicker: "Evaluation with a body",
    shortAnswer:
      "Emotion is not a decoration on thought. It is evaluation — often with physiology — implemented in overlapping networks. Circuit research, especially on defensive processing, is real. Flattening it to “amygdala equals fear” is not.",
    shortDefinition:
      "Affective processes that rank events and prepare action, tightly coupled to cognition and the body.",
    overview:
      "Pessoa argues emotion and cognition are integrated. LeDoux reviews emotion circuits with substantial discussion of amygdala-related threat processing in animals. Both are easy to misread as a consumer personality map.",
    simpleTerms:
      "Feelings are the mind’s way of saying “this matters, move.” They use the body. They are not a separate animal living in one lump of tissue.",
    scientificExplanation:
      "Defensive circuits can be studied with precision in animals. Human subjective fear is related but not identical. Regulation work (Gross) sits on the psychological side of the same phenomenon.",
    neurosciencePerspective:
      "Distributed affective-cognitive networks beat single-region slogans.",
    psychologyPerspective:
      "Naming the emotion and where you intervene (situation, attention, meaning, response) is often more useful than naming a brain region.",
    whatResearchShows:
      "Circuit specialization exists. Integration of emotion and cognition is a serious theoretical claim with empirical backing.",
    whatResearchDoesNotProve:
      "Your relationship pain is not “located” in a named nucleus by this page.",
    whatRemainsUncertain:
      "Mapping discrete folk-emotion words onto circuits remains contested.",
    practicalImplications:
      "Treat emotion as information plus a pull to act. Ask what the pull buys in the next two minutes.",
    mechanisms: ["defensive circuits", "interoception", "affective-cognitive integration"],
    related: [
      { cluster: "neuroscience", slug: "brain" },
      { cluster: "psychology", slug: "emotional-regulation" },
      { cluster: "brain-and-behavior", slug: "why-rejection-hurts" },
      { cluster: "brain-and-behavior", slug: "why-we-get-anxious" },
    ],
    papers: ["pessoa2008", "ledoux2000", "gross1998"],
    faqs: [
      {
        q: "Are emotions irrational?",
        a: "They are fast evaluations. They can be miscalibrated for modern cues. That is not the same as noise.",
      },
    ],
    ...DATES,
  },
  {
    cluster: "neuroscience",
    slug: "sleep",
    kind: "concept",
    title: "Sleep and the brain",
    metaTitle: "Sleep, Memory, and Emotion: What the Research Actually Supports",
    metaDescription:
      "Sleep is an active state that supports memory and affect. Why restriction impairs next-day control — and which popular claims go too far.",
    intent: "scientific",
    kicker: "An active state",
    shortAnswer:
      "Sleep supports memory, affective processing, and next-day control. It is not wasted time. If focus, craving, and irritability worsen together, ask about sleep before inventing a new personality theory. Some popular books outrun the reviews.",
    shortDefinition:
      "A biologically active state implicated in memory consolidation, emotional processing, and next-day cognitive control.",
    overview:
      "Walker’s 2009 review is a careful entry point: sleep contributes to cognition and emotion; deprivation impairs them. That is not a license for every sleep-hack claim on the internet.",
    simpleTerms:
      "Sleep is when the brain does maintenance that thinking cannot replace. Shortchange it and attention, mood, and memory usually get worse.",
    scientificExplanation:
      "Restriction impairs attention. Sleep is implicated in memory consolidation. Bidirectional links with stress are clinically obvious: pre-sleep cognitive arousal competes with sleep pressure.",
    neurosciencePerspective:
      "Treat sleep as part of the control system, not as optional wellness.",
    psychologyPerspective:
      "Rumination and late evaluative information are behavioral enemies of sleep. CBT-I is a clinical literature; this page is not that protocol.",
    whatResearchShows:
      "Reviewed evidence links sleep to memory and affect. Deprivation has cognitive costs.",
    whatResearchDoesNotProve:
      "A specific dream-decoding theory, a guaranteed IQ boost, or a diagnosis of a sleep disorder from text.",
    whatRemainsUncertain:
      "Optimal duration is individual. Chronic insomnia often belongs with a clinician.",
    practicalImplications:
      "Protecting the last 40 minutes from new evaluative information is a reasonable behavioral test. Chronic problems deserve clinical care, ideally someone who knows CBT-I.",
    mechanisms: ["consolidation", "affective processing", "sleep pressure vs arousal"],
    related: [
      { cluster: "neuroscience", slug: "memory" },
      { cluster: "neuroscience", slug: "attention" },
      { cluster: "neuroscience", slug: "stress" },
      { cluster: "psychology", slug: "emotional-regulation" },
    ],
    papers: ["walker2009"],
    faqs: [
      {
        q: "Should I try a sleep experiment here?",
        a: "Protecting the last 40 minutes from new evaluative information is a reasonable behavioral test. Chronic insomnia often belongs with a clinician.",
      },
    ],
    ...DATES,
  },
  {
    cluster: "neuroscience",
    slug: "decision-making",
    kind: "concept",
    title: "Decision making",
    metaTitle: "Decision Making Under Uncertainty: Loss, Delay, and Control",
    metaDescription:
      "How prospect theory and stressed control systems explain indecision — without treating you as a broken calculator.",
    intent: "explanatory",
    kicker: "Value under uncertainty",
    shortAnswer:
      "Deciding is selecting actions when outcomes are delayed, social, or poorly known. Prospect theory remains a landmark: losses and gains are not psychologically symmetric. Indecision is often threat management, not a broken calculator.",
    shortDefinition:
      "Selecting actions under uncertainty, delay, effort, and social evaluation.",
    overview:
      "Kahneman and Tversky showed patterned departures from expected-utility theory, including loss aversion relative to a reference point. Stress research suggests flexible control is more expensive under load, which can freeze choice.",
    simpleTerms:
      "Your mind is not a spreadsheet. It hates some losses more than it likes equal gains. When tired or threatened, it prefers the familiar option or no option.",
    scientificExplanation:
      "Laboratory choice is not every life decision, but the qualitative pattern — reference points, loss weight — still teaches. Combine that with limited working memory and you get “I cannot decide” as a control problem.",
    neurosciencePerspective:
      "Valuation and control are implemented in overlapping networks, not a homunculus with a clipboard.",
    psychologyPerspective:
      "Perfectionistic cost can make any option look like possible humiliation, which freezes the system. Anxiety and indecision often travel together.",
    whatResearchShows:
      "Prospect theory is a high-evidence experimental landmark. Stress-control reviews explain why flexibility drops under load.",
    whatResearchDoesNotProve:
      "That you should always decide faster, or that a personality type is “bad at decisions.”",
    whatRemainsUncertain:
      "Which real-world choices are reversible is often the more useful question than “what would a rational agent do.”",
    practicalImplications:
      "Separate reversible from irreversible choices. For reversible ones, run a small experiment instead of seeking a feeling of certainty.",
    mechanisms: ["reference points", "loss aversion", "effort cost", "control under stress"],
    related: [
      { cluster: "psychology", slug: "cognitive-biases" },
      { cluster: "psychology", slug: "decision-making" },
      { cluster: "neuroscience", slug: "stress" },
      { cluster: "brain-and-behavior", slug: "why-we-avoid-things" },
    ],
    papers: ["kahneman1979", "arnsten2009", "baddeley2003"],
    faqs: [
      {
        q: "How do I decide faster?",
        a: "Separate reversible from irreversible choices. For reversible ones, run a small experiment instead of seeking a feeling of certainty.",
      },
    ],
    ...DATES,
  },
  {
    cluster: "neuroscience",
    slug: "neuroplasticity",
    kind: "concept",
    title: "Neuroplasticity",
    metaTitle: "Neuroplasticity: Real Change, Not a 21-Day Rewrite",
    metaDescription:
      "The nervous system changes with experience. That is true. Guarantees about rewiring in 21 days are not. How to talk about plasticity without myths.",
    intent: "informational",
    kicker: "Change is possible and slow",
    shortAnswer:
      "Neuroplasticity means nervous systems change with experience. That is one of the better-established ideas in the field. It does not mean you can rewire a personality on a slogan timeline, and it does not mean trauma writes a single permanent fate.",
    shortDefinition:
      "Experience-dependent change in nervous-system structure or function, at many timescales.",
    overview:
      "Plasticity is why learning and habit are possible. It is also why repetition sticks. Marketing uses the word as a magic wand. Science uses it as a family of mechanisms, many of which are slow, constrained, and context-dependent.",
    simpleTerms:
      "Your brain is not concrete. It is also not Play-Doh you reshape in three weeks. Practice changes what is easy. That takes repetition in a real context.",
    scientificExplanation:
      "Habit research (Wood) shows context-response learning that can persist when goals change — a behavioral face of plasticity. Stress literature warns against “permanently destroyed brain” slogans as well as against miracle rewiring.",
    neurosciencePerspective:
      "Plasticity is not uniformly good. The system can get better at rumination too.",
    psychologyPerspective:
      "Behavior change is mostly cue, repetition, and payoff — not a new self-description.",
    whatResearchShows:
      "Learning changes what the system does. Habit reviews document persistence after goal shift.",
    whatResearchDoesNotProve:
      "A 21-day rewiring guarantee, or that a conversation rewired you.",
    whatRemainsUncertain:
      "Which interventions produce which circuit changes in which people is a clinical research question, not a webpage promise.",
    practicalImplications:
      "Pick a small action in a stable context and repeat it. Judge plasticity by what gets easier, not by a feeling of transformation.",
    mechanisms: ["experience-dependent change", "habit learning", "constraint"],
    related: [
      { cluster: "neuroscience", slug: "habits" },
      { cluster: "neuroscience", slug: "brain" },
      { cluster: "psychology", slug: "behavioral-psychology" },
    ],
    papers: ["wood2016", "mcewen1998"],
    faqs: [
      {
        q: "Can I rewire my brain in 21 days?",
        a: "Plasticity is real. 21-day rewiring guarantees are not. Context stability and repetition matter more than a slogan.",
      },
    ],
    ...DATES,
  },
  {
    cluster: "neuroscience",
    slug: "habits",
    kind: "concept",
    title: "Habits in the nervous system",
    metaTitle: "How Habits Form: Cue, Repetition, and Context",
    metaDescription:
      "Habits shift control from a freshly computed goal toward a cued response. What Wood’s habit review implies for change — without 21-day myths.",
    intent: "practical",
    kicker: "Cue, response, payoff",
    shortAnswer:
      "Habits form through repetition in a stable context. Control shifts from a freshly computed goal toward a cued response. That is efficient. It also ignores your new identity statement. Change the first ten seconds more often than you change your self-description.",
    shortDefinition:
      "Context-response learning that can persist when goals change.",
    overview:
      "Wood and Rünger’s review is the backbone of this page: habits are learned associations, not motivational speeches. Insight that ignores the first reinforcing minutes will usually lose to the habit.",
    simpleTerms:
      "If the same cue keeps getting the same payoff, the action gets cheaper. Your new values are not automatically in charge.",
    scientificExplanation:
      "Repetition in stable contexts is the engine. Goals still matter for starting and for effortful override. Under stress, more habitual responding can weigh more in models of prefrontal impairment.",
    neurosciencePerspective:
      "Habit is a control-mode shift, not a moral failure.",
    psychologyPerspective:
      "Behavioral psychology’s three-term contingency (cue, action, consequence) is the same story in another dialect.",
    whatResearchShows:
      "Human behavioral reviews support context-response learning and persistence after goal change.",
    whatResearchDoesNotProve:
      "A universal number of days to form a habit, or that every loop is a “dopamine addiction.”",
    whatRemainsUncertain:
      "Not every everyday habit is equally well studied. Complex social routines are messier than lab key-presses.",
    practicalImplications:
      "Alter the cue. Make the first action tiny. Put a different payoff in the first minute. Do not wait to feel like a different person.",
    mechanisms: ["context-response learning", "repetition", "goal vs habit control"],
    related: [
      { cluster: "psychology", slug: "habits" },
      { cluster: "psychology", slug: "behavioral-psychology" },
      { cluster: "neuroscience", slug: "reward-system" },
      { cluster: "brain-and-behavior", slug: "why-we-form-habits" },
    ],
    papers: ["wood2016", "arnsten2009", "schultz1997"],
    faqs: [
      {
        q: "How long to form a habit?",
        a: "There is no serious universal number. Context stability and repetition matter more than a 21-day slogan.",
      },
    ],
    ...DATES,
  },
];
