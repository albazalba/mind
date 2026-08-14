import type { KnowledgeTopic } from "./types";

const DATES = { published: "2026-08-11", updated: "2026-08-14", reviewed: "2026-08-14" } as const;

export const BEHAVIOR_TOPICS: KnowledgeTopic[] = [
  {
    cluster: "brain-and-behavior",
    slug: "",
    kind: "pillar",
    title: "Brain and behavior",
    metaTitle: "Brain and Behavior: Why the Mind Keeps Doing This",
    metaDescription:
      "Behavior is what can be seen. The brain is a set of learning and control systems. Connecting the two without cartoon anatomy — through real questions.",
    intent: "exploratory",
    kicker: "The product question",
    shortAnswer:
      "Behavior is what can be seen. The brain is a set of learning and control systems that make some behaviors cheap and others expensive. Connecting the two without cartoon anatomy is the point of this cluster. Most “why do I keep doing this” questions are learning questions.",
    shortDefinition:
      "Lived questions at the intersection of psychology and neuroscience: why loops start, pay off, and persist.",
    overview:
      "A cue arrives. A prediction is made. The body shifts. An action buys relief or reward. That payoff teaches the next repetition. Insight that ignores the first reinforcing minutes will usually lose to the habit.",
    simpleTerms:
      "Your mind is not randomly broken. It is doing a job that paid off recently. These pages name the job.",
    scientificExplanation:
      "We combine habit learning, reward prediction, stress-control tradeoffs, rumination research, and emotion regulation — always at the level of mechanisms, never as a diagnosis.",
    whatResearchShows:
      "The seed library supports claims about habits, dopamine-as-wanting, rumination as a maintaining process, stress and prefrontal control, and sleep.",
    whatResearchDoesNotProve:
      "That your specific loop is a disorder, or that a region of your brain has been measured.",
    whatRemainsUncertain:
      "Which mechanism is primary in a given week is an empirical question for that life.",
    practicalImplications:
      "Start with one recent episode in concrete terms. Then open the matching question page. Experiments belong in the studio; these pages stay educational.",
    mechanisms: ["cue", "prediction", "payoff", "repetition"],
    related: [
      { cluster: "brain-and-behavior", slug: "why-we-procrastinate" },
      { cluster: "brain-and-behavior", slug: "why-we-ruminate" },
      { cluster: "neuroscience", slug: "habits" },
      { cluster: "psychology", slug: "" },
    ],
    papers: ["wood2016", "schultz1997", "nolenshoeksema2000"],
    faqs: [
      {
        q: "Where should I start?",
        a: "Describe one recent episode in concrete terms, or pick the question below that is closest to what the mind is doing.",
      },
    ],
    ...DATES,
  },
  {
    cluster: "brain-and-behavior",
    slug: "why-we-procrastinate",
    kind: "question",
    title: "Why do we procrastinate?",
    metaTitle: "Why Do We Procrastinate? Psychology and Neuroscience",
    metaDescription:
      "Procrastination is often delay that buys relief now. How reward, avoidance, executive control, and habits explain putting things off.",
    intent: "explanatory",
    kicker: "Relief now, cost later",
    shortAnswer:
      "We procrastinate when an action’s cost is high now and its reward is delayed, while an alternative (scrolling, tidying, planning) pays immediately. That is learning plus valuation, not a moral verdict. Stress and tired control make the immediate option even cheaper.",
    shortDefinition:
      "Putting off a valued action in favor of something that reduces discomfort or supplies a quicker payoff.",
    overview:
      "Task initiation is an effort-and-threat problem as much as a time problem. High standards raise the cost of starting. Avoidance of evaluation is a reinforcer. The phone is a variable-ratio machine sitting on the desk.",
    simpleTerms:
      "The task feels heavy. Something else feels lighter in the next thirty seconds. Your nervous system picks lighter. Then it learns to pick lighter again.",
    scientificExplanation:
      "Reward prediction and incentive salience explain cue-driven pulling toward the easy option. Habits explain why the same context (desk, evening, laptop) triggers the same delay. Stress reviews suggest prefrontal control is more expensive under load.",
    psychologyPerspective:
      "Behavioral: what is being reinforced in the first two minutes? Cognitive: what catastrophe is starting supposed to risk?",
    neurosciencePerspective:
      "Not “low dopamine.” Wanting and prediction-error systems, plus taxed control, plus sleep debt.",
    whatResearchShows:
      "Habit context-response learning; dopamine as wanting/learning rather than pleasure; stress-control tradeoffs.",
    whatResearchDoesNotProve:
      "That you have a disorder, or that a detox protocol was measured in you.",
    whatRemainsUncertain:
      "How much of a given person’s delay is ADHD, depression, sleep, or skill is a clinical question when impairment is large.",
    practicalImplications:
      "Make the first unit smaller than your pride wants. Change the cue (phone in another room). Pair start with a two-minute completion. This is education, not a treatment plan.",
    mechanisms: ["delay discounting", "avoidance", "cue-driven wanting", "control cost"],
    related: [
      { cluster: "psychology", slug: "motivation" },
      { cluster: "neuroscience", slug: "reward-system" },
      { cluster: "neuroscience", slug: "habits" },
      { cluster: "psychology", slug: "behavioral-psychology" },
      { cluster: "brain-and-behavior", slug: "why-we-avoid-things" },
      { cluster: "brain-and-behavior", slug: "why-we-lose-motivation" },
    ],
    papers: ["wood2016", "berridge1998", "schultz1997", "arnsten2009"],
    faqs: [
      {
        q: "Is procrastination laziness?",
        a: "Laziness is a moral nickname. The mechanism is usually cost now versus payoff later, plus a competing immediate reinforcer.",
      },
      {
        q: "Does dopamine cause procrastination?",
        a: "Dopamine research is about prediction and wanting, not a lab value that proves you procrastinate. Cues can pull. That is not a diagnosis.",
      },
    ],
    ...DATES,
  },
  {
    cluster: "brain-and-behavior",
    slug: "why-we-overthink",
    kind: "question",
    title: "Why do we overthink?",
    metaTitle: "Why Do We Overthink? Control, Uncertainty, and Working Memory",
    metaDescription:
      "Overthinking is often an attempt to reduce uncertainty by using working memory as a simulator. When it helps, and when it becomes rumination.",
    intent: "explanatory",
    kicker: "Simulation as safety behavior",
    shortAnswer:
      "We overthink when the mind treats extra simulation as a way to prevent a bad outcome. Sometimes that is useful planning. Often it is a safety behavior: it feels like doing something about uncertainty while occupying working memory and delaying a test in the world.",
    shortDefinition:
      "Repetitive, hard-to-stop simulation of outcomes, usually in an attempt to reduce uncertainty or prevent error.",
    overview:
      "Overthinking overlaps with worry (future) and rumination (past). The shared engine is attention stuck on an unanswered question. Concrete, time-bounded problem-solving is a different use of the same machinery.",
    simpleTerms:
      "Your mind is running scenarios because not-knowing feels unsafe. The running can become the problem.",
    scientificExplanation:
      "Working memory is limited, so simulation crowds out action. Emotion-cognition integration means the body stays in the loop. Regulation research locates this as an attentional strategy that can backfire.",
    psychologyPerspective:
      "Worry can function as a mental safety behavior. That feeling of usefulness reinforces the habit even when decisions do not improve.",
    neurosciencePerspective:
      "Control systems are trying to reduce prediction error. Under stress they may do it by rehearsal rather than by a small experiment.",
    whatResearchShows:
      "Limited working memory; rumination as a maintaining process in longitudinal work; emotion-regulation as a sequence.",
    whatResearchDoesNotProve:
      "That all careful thought is pathology.",
    whatRemainsUncertain:
      "Where planning ends and a maintaining loop begins is a judgment call in a specific week.",
    practicalImplications:
      "Write the feared outcome and the smallest reversible test. Time-box simulation. If the thought is traumatic or impairing, that is clinical territory.",
    mechanisms: ["uncertainty reduction", "working memory occupancy", "safety behavior"],
    related: [
      { cluster: "brain-and-behavior", slug: "why-we-ruminate" },
      { cluster: "psychology", slug: "cognitive-psychology" },
      { cluster: "psychology", slug: "emotional-regulation" },
      { cluster: "neuroscience", slug: "attention" },
    ],
    papers: ["baddeley2003", "gross1998", "nolenshoeksema2000"],
    faqs: [
      {
        q: "Is overthinking the same as rumination?",
        a: "They overlap. Rumination is often past-oriented and passive. Overthinking can be future-oriented worry. Both can occupy working memory without producing a next step.",
      },
    ],
    ...DATES,
  },
  {
    cluster: "brain-and-behavior",
    slug: "why-rejection-hurts",
    kind: "question",
    title: "Why does rejection hurt?",
    metaTitle: "Why Rejection Hurts: Social Evaluation and Unfinished Prediction",
    metaDescription:
      "Rejection is a high-priority social cue. Why it can feel physically intense without being a diagnosis — and what research does not license.",
    intent: "exploratory",
    kicker: "A high-priority cue",
    shortAnswer:
      "Rejection hurts because other people are the most important objects we predict. Social evaluation ranks high. An unanswered social question keeps the simulator running. The intensity can be real without being a disorder, and without proving a pop-neuroscience story about “the same pain as a broken bone.”",
    shortDefinition:
      "Distress after actual or imagined loss of belonging, status, or a hoped-for bond.",
    overview:
      "Someone who mattered can leave an open question. The mind keeps simulating to close it. That is unfinished prediction plus memory plus sometimes attachment-shaped expectations. If there is abuse or danger, safety outranks analysis.",
    simpleTerms:
      "Your system treats being pushed out as important. Of course it stings. Importance is not a diagnosis.",
    scientificExplanation:
      "Emotion-cognition networks treat social events as more than “just thoughts.” We do not over-claim imaging overlap with physical pain; that literature is easy to over-literalize and is not in our seed library as a citation here.",
    psychologyPerspective:
      "Rumination can maintain the hurt by rehearsal. Attachment-shaped predictions can amplify threat of loss without a quiz label.",
    neurosciencePerspective:
      "Affective evaluation is embodied. That is not a personal scan.",
    whatResearchShows:
      "Rumination predicts later distress. Emotion and cognition interact in distributed networks.",
    whatResearchDoesNotProve:
      "A specific attachment type, or that you must stay or leave.",
    whatRemainsUncertain:
      "Grief versus a maintaining loop versus depression is a clinical distinction when function collapses.",
    practicalImplications:
      "Limit rehearsal windows. Seek support from living people. Get clinical help if you are unsafe or unable to function.",
    mechanisms: ["social evaluation", "unfinished prediction", "rehearsal"],
    related: [
      { cluster: "psychology", slug: "social-psychology" },
      { cluster: "psychology", slug: "attachment" },
      { cluster: "brain-and-behavior", slug: "why-we-ruminate" },
      { cluster: "neuroscience", slug: "emotion" },
    ],
    papers: ["pessoa2008", "nolenshoeksema2000"],
    faqs: [
      {
        q: "Does rejection use the same brain areas as physical pain?",
        a: "That claim is popular and easy to over-literalize. We do not treat it as a settled citation on this page. The hurt can be intense without that slogan.",
      },
    ],
    ...DATES,
  },
  {
    cluster: "brain-and-behavior",
    slug: "why-we-form-habits",
    kind: "question",
    title: "Why do we form habits?",
    metaTitle: "Why We Form Habits: Efficiency, Context, and Repetition",
    metaDescription:
      "Habits exist because repetition in a stable context makes action cheaper. That efficiency is the point — and the trap.",
    intent: "explanatory",
    kicker: "Cheap is the feature",
    shortAnswer:
      "We form habits because a nervous system that recomputed every action from scratch would be exhausted. Repetition in a stable context shifts control toward a cued response. That efficiency is adaptive. It becomes a trap when the cue still fires after the goal has changed.",
    shortDefinition:
      "The tendency of repeated, context-stable actions to become automatic.",
    overview:
      "See also the concept pages on habits. This question page is the “why” in everyday language.",
    simpleTerms:
      "Your brain loves a shortcut that worked. Shortcuts do not ask permission when your values update.",
    scientificExplanation:
      "Wood and Rünger: context-response learning, persistence when goals change. Reward prediction teaches which cues are worth answering. Stress can bias toward the already-learned path.",
    whatResearchShows:
      "Strong review evidence for habit as learned automaticity in context.",
    whatResearchDoesNotProve:
      "A 21-day clock, or that every habit is addiction.",
    whatRemainsUncertain:
      "How “habit” versus “goal-directed” a given phone check is, without measurement.",
    practicalImplications:
      "Change context first. Then a tiny new response. Judge success by days of cue pairing.",
    mechanisms: ["automaticity", "context", "repetition"],
    related: [
      { cluster: "neuroscience", slug: "habits" },
      { cluster: "psychology", slug: "habits" },
      { cluster: "neuroscience", slug: "neuroplasticity" },
      { cluster: "brain-and-behavior", slug: "why-we-procrastinate" },
    ],
    papers: ["wood2016", "schultz1997"],
    faqs: [
      {
        q: "Are habits bad?",
        a: "No. They are efficiency. The question is whether the cued response still serves the life you want.",
      },
    ],
    ...DATES,
  },
  {
    cluster: "brain-and-behavior",
    slug: "why-we-avoid-things",
    kind: "question",
    title: "Why do we avoid things?",
    metaTitle: "Why We Avoid Things: Short-Term Relief, Long-Term Teaching",
    metaDescription:
      "Avoidance works — that is why it continues. How relief reinforces fear and delay, and why a webpage is not exposure therapy.",
    intent: "explanatory",
    kicker: "It works, then it teaches",
    shortAnswer:
      "We avoid because avoidance works in the next minutes: anxiety drops, a feared evaluation is postponed, an identity stays untested. That relief is a reinforcer. Over time the mind learns that the thing was as dangerous as the feeling implied, because it was never checked.",
    shortDefinition:
      "Actions or inactions that reduce contact with a feared cue, thought, or task.",
    overview:
      "Clinical literatures on anxiety treat avoidance and safety behaviors as excellent short-term tools and costly long-term teachers. This page explains the mechanism. It is not a self-assigned exposure protocol.",
    simpleTerms:
      "Skipping the thing makes the feeling drop. Your brain files that as success. Tomorrow the thing looks larger.",
    scientificExplanation:
      "Behavioral learning plus threat circuits plus taxed control. CBT trial literature includes exposure-based methods; those are clinical, not website homework by default.",
    psychologyPerspective:
      "Name the two-minute payoff. Ask what belief never gets tested.",
    neurosciencePerspective:
      "Defensive processing is real. “Amygdala hijack” slogans are not a personal measurement.",
    whatResearchShows:
      "Emotion-circuit reviews; CBT efficacy in trials (not a personal prescription); habit and reinforcement logic.",
    whatResearchDoesNotProve:
      "That you should flood yourself. That you have an anxiety disorder.",
    whatRemainsUncertain:
      "When avoidance is wisdom (true danger) versus a maintaining loop.",
    practicalImplications:
      "If the avoided thing is actually dangerous, avoid it and get help. If it is an email, a tiny approach experiment may teach more than rumination. Clinical exposure belongs with a clinician.",
    mechanisms: ["negative reinforcement", "safety behaviors", "threat prediction"],
    related: [
      { cluster: "psychology", slug: "behavioral-psychology" },
      { cluster: "brain-and-behavior", slug: "why-we-get-anxious" },
      { cluster: "brain-and-behavior", slug: "why-we-procrastinate" },
      { cluster: "neuroscience", slug: "emotion" },
    ],
    papers: ["ledoux2000", "hofmann2012", "wood2016"],
    faqs: [
      {
        q: "Should I force myself to stop avoiding?",
        a: "Not from a webpage, and not if there is real danger. Tiny, reversible approach experiments can be educational. Treatment is clinical.",
      },
    ],
    ...DATES,
  },
  {
    cluster: "brain-and-behavior",
    slug: "why-we-get-anxious",
    kind: "question",
    title: "Why do we get anxious?",
    metaTitle: "Why We Get Anxious: Prediction, Body, and Avoidance",
    metaDescription:
      "Anxiety is future-oriented apprehension with thought, physiology, and behavior. A prediction with a body — not automatically a disorder.",
    intent: "explanatory",
    kicker: "A prediction with a body",
    shortAnswer:
      "We get anxious when the mind forecasts threat — social, bodily, or evaluative — and the body prepares. The word names an experience. It does not automatically name a disorder. Checking, avoiding, and rehearsing can reduce uncertainty now and preserve the forecast later.",
    shortDefinition:
      "Future-oriented apprehension with cognitive, physiological, and behavioral parts.",
    overview:
      "Anxiety often pairs a threat forecast with arousal and a move that reduces uncertainty now. That move can be the teacher. MIND does not treat anxiety. It can explain mechanisms and suggest tiny experiments. Care, medication, and diagnosis are clinical acts.",
    simpleTerms:
      "Your system thinks something bad might happen and gets the body ready. Sometimes that is accurate. Sometimes the getting-ready is the whole show.",
    scientificExplanation:
      "Defensive circuits, interoception, and prefrontal control under stress are the neuroscience vocabulary. Psychology adds avoidance and worry as learning. Sleep loss makes the whole apparatus cheaper to trigger.",
    whatResearchShows:
      "Stress-control reviews; emotion circuits; sleep and affect; CBT efficacy in trials for many problems — not a personal plan.",
    whatResearchDoesNotProve:
      "Your diagnosis. Your cortisol. That this site is treating you.",
    whatRemainsUncertain:
      "Medical causes of anxiety-like states exist. Assessment belongs with a clinician when impairment is significant.",
    practicalImplications:
      "Notice the two-minute safety behavior. Protect sleep. Seek care when life shrinks or panic is unexplained.",
    mechanisms: ["threat forecast", "arousal", "avoidance", "worry"],
    related: [
      { cluster: "neuroscience", slug: "stress" },
      { cluster: "neuroscience", slug: "emotion" },
      { cluster: "brain-and-behavior", slug: "why-we-avoid-things" },
      { cluster: "brain-and-behavior", slug: "why-we-overthink" },
      { cluster: "psychology", slug: "emotional-regulation" },
    ],
    papers: ["arnsten2009", "ledoux2000", "walker2009", "hofmann2012"],
    faqs: [
      {
        q: "Is this site treating my anxiety?",
        a: "No. It can explain mechanisms and suggest tiny experiments. Care, medication, and diagnosis are clinical acts.",
      },
    ],
    ...DATES,
  },
  {
    cluster: "brain-and-behavior",
    slug: "why-we-ruminate",
    kind: "question",
    title: "Why do we ruminate?",
    metaTitle: "Why We Ruminate: Unfinished Questions and Mood",
    metaDescription:
      "Rumination is repetitive, passive focus on distress. Why it continues, how it differs from problem-solving, and what research actually shows.",
    intent: "explanatory",
    kicker: "A use of attention",
    shortAnswer:
      "We ruminate because it can feel like the only way to settle an unanswered question, and because it can postpone feeling. Both payoffs teach the next loop. Rumination is a process with a substantial evidence base as a maintaining factor for low mood. It is not a diagnosis and not the same as concrete reflection.",
    shortDefinition:
      "Repetitive, passive focus on distress and its meanings, often past-oriented, without moving into a next step.",
    overview:
      "Nolen-Hoeksema’s longitudinal work found that a ruminative response style predicted later distress. That supports rumination as a maintaining process. It does not establish a single neural mechanism, and it is self-report research with those limits.",
    simpleTerms:
      "You keep turning the same painful story because stopping feels like leaving it unsolved — or like having to feel it. The turning is practice.",
    scientificExplanation:
      "Attention plus working memory occupancy plus negative reinforcement (avoided affect). Sleep and stress make the loop cheaper.",
    psychologyPerspective:
      "Concrete, time-bounded problem-solving is a different use of the same machinery.",
    neurosciencePerspective:
      "Do not invent a rumination nucleus. Control and affect networks are the honest level of talk.",
    whatResearchShows:
      "Ruminative style predicted later distress in community adults (moderate evidence, self-report).",
    whatResearchDoesNotProve:
      "That all thinking about pain is rumination, or that you have depression because you replayed a conversation.",
    whatRemainsUncertain:
      "Causal neural pathways; cultural differences in what counts as useful reflection.",
    practicalImplications:
      "If you can name a next physical step, it may be problem-solving. If you cannot, time-box and get off the mental wheel. Impairing low mood deserves clinical care.",
    mechanisms: ["passive replay", "unfinished question", "negative reinforcement"],
    related: [
      { cluster: "psychology", slug: "memory" },
      { cluster: "brain-and-behavior", slug: "why-we-overthink" },
      { cluster: "neuroscience", slug: "attention" },
      { cluster: "psychology", slug: "emotional-regulation" },
    ],
    papers: ["nolenshoeksema2000", "baddeley2003", "walker2009"],
    faqs: [
      {
        q: "Is all thinking about a problem rumination?",
        a: "No. Concrete, time-bounded problem-solving is a different use of the same machinery.",
      },
      {
        q: "Can rumination become a habit?",
        a: "Yes, in the ordinary learning sense: a context (night, bed, a song) cues the same replay because it has paid off as a feeling of doing something.",
      },
    ],
    ...DATES,
  },
  {
    cluster: "brain-and-behavior",
    slug: "why-we-lose-motivation",
    kind: "question",
    title: "Why do we lose motivation?",
    metaTitle: "Why We Lose Motivation: Cost, Sleep, Meaning, and Delay",
    metaDescription:
      "Motivation drops when effort rises, rewards recede, sleep collapses, or meaning thins. Not automatically a chemical story from a chat.",
    intent: "explanatory",
    kicker: "The numbers changed",
    shortAnswer:
      "We lose motivation when the computation changes: more effort, less expected value, longer delay, worse sleep, thinner meaning, or a mood that taxes initiation. That can look like a character change overnight. It is often state plus learning. Sometimes it is medical. A website cannot tell those apart.",
    shortDefinition:
      "A drop in the initiation or persistence of action toward a previously valued goal.",
    overview:
      "High standards raise start cost. Depression, anemia, thyroid disease, and sleep disorders can look like “laziness.” This page stays educational and sends impairing change to a clinician.",
    simpleTerms:
      "The task got heavier or the prize got farther or you got more tired. Wanting can stay while starting dies.",
    scientificExplanation:
      "Incentive salience can still make cues pull (you want to want). Effort and delay discount the goal. Sleep reviews show next-day control and affect suffer with restriction. Habit context may be broken (vacation, burnout).",
    whatResearchShows:
      "Wanting versus liking; sleep-cognition; habits needing context.",
    whatResearchDoesNotProve:
      "Your neurotransmitter levels. That you must “grind.”",
    whatRemainsUncertain:
      "When a motivation collapse is a major depressive episode is a clinical judgment.",
    practicalImplications:
      "Restore sleep. Shrink the first action. If motivation stays gone across domains for weeks, see a clinician. Do not let a webpage talk you out of medical care.",
    mechanisms: ["effort cost", "delay", "sleep", "mood", "meaning"],
    related: [
      { cluster: "psychology", slug: "motivation" },
      { cluster: "neuroscience", slug: "reward-system" },
      { cluster: "neuroscience", slug: "sleep" },
      { cluster: "brain-and-behavior", slug: "why-we-procrastinate" },
    ],
    papers: ["berridge1998", "walker2009", "wood2016"],
    faqs: [
      {
        q: "Is this depression?",
        a: "This site will not say. A wide, lasting loss of pleasure or drive with impairment belongs with a clinician, not a article.",
      },
    ],
    ...DATES,
  },
];
