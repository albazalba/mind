import type { KnowledgeTopic } from "./types";

const DATES = { published: "2026-08-11", updated: "2026-08-14", reviewed: "2026-08-14" } as const;

export const RESEARCH_TOPICS: KnowledgeTopic[] = [
  {
    cluster: "research",
    slug: "neuroscience",
    kind: "research",
    title: "Neuroscience research",
    metaTitle: "Neuroscience Research in MIND’s Reviewed Library",
    metaDescription:
      "How MIND reads neuroscience papers: circuits, neuromodulators, sleep, stress — group-level evidence with explicit limits, never a personal scan.",
    intent: "research",
    kicker: "Group evidence",
    shortAnswer:
      "MIND’s neuroscience library is a small, reviewed set of papers with DOI or PMID identifiers. It includes experimental work on reward prediction, reviews of stress and prefrontal control, sleep and affect, and emotion circuits. These papers support mechanism-level teaching. They do not license a claim about your unmeasured brain.",
    shortDefinition:
      "Curated neuroscience sources used for public explanations and for the in-app research explorer.",
    overview:
      "What researchers studied here ranges from primate electrophysiology to human-relevant reviews. What they found is cited below with limitations. Popular books sometimes outrun this set; we stay inside it.",
    simpleTerms:
      "We only point to papers we actually store. If there is no DOI or PMID in the library, we do not invent a citation.",
    scientificExplanation:
      "Evidence strength in the library is labeled (high/moderate) from study type and field consensus in the seed record — not from a fake meta-score.",
    whatResearchShows:
      "Prediction-error dopamine signalling in animals; stress signalling impairing prefrontal function in models; sleep supporting memory and emotion; distributed emotion-cognition networks.",
    whatResearchDoesNotProve:
      "Your dopamine, your amygdala, a diagnosis, or that an app “saw” your circuits.",
    whatRemainsUncertain:
      "Translation from animal circuit work to a particular human Tuesday.",
    practicalImplications:
      "Use these papers to reject myths. Use the explorer to ask a question against the same library. Clinical decisions need a clinician.",
    mechanisms: ["prediction error", "stress-control", "sleep", "defensive circuits"],
    related: [
      { cluster: "neuroscience", slug: "" },
      { cluster: "research", slug: "meta-analysis" },
      { cluster: "research", slug: "stress-and-memory" },
    ],
    papers: ["schultz1997", "berridge1998", "arnsten2009", "walker2009", "ledoux2000", "pessoa2008", "baddeley2003"],
    faqs: [
      {
        q: "Why so few papers?",
        a: "Quality and identifiers beat a wall of unverified links. The library will grow only with DOI or PMID and editorial review.",
      },
    ],
    ...DATES,
  },
  {
    cluster: "research",
    slug: "psychology",
    kind: "research",
    title: "Psychology research",
    metaTitle: "Psychology Research in MIND’s Reviewed Library",
    metaDescription:
      "Rumination, habit, emotion regulation, prospect theory, and CBT meta-analyses — what the curated psychology sources show and do not show.",
    intent: "research",
    kicker: "Processes, not verdicts",
    shortAnswer:
      "The psychology side of the library includes longitudinal rumination work, a habit review, Gross’s emotion-regulation framework, prospect theory, and a review of CBT meta-analyses. Together they support process-level claims. They do not turn this website into a clinic.",
    shortDefinition:
      "Curated psychological sources used to explain learning, attention, emotion, and behavior-change research.",
    overview:
      "What researchers studied: response styles, context-response habits, decision under risk, regulation strategies, and clinical trial packages. What they found is not a personal protocol.",
    simpleTerms:
      "These papers help name mechanisms. They do not name your disorder.",
    scientificExplanation:
      "Study types differ: experiments, reviews, meta-analyses, longitudinal surveys. We show type, population, finding, and limitation on every citation card.",
    whatResearchShows:
      "Rumination as a maintaining process; habits as context-response learning; patterned decision biases; regulation as a sequence; CBT effects in trials with variation by condition.",
    whatResearchDoesNotProve:
      "That reading MIND is CBT, or that a matching word in your journal is a diagnosis.",
    whatRemainsUncertain:
      "How any one life maps onto trial samples.",
    practicalImplications:
      "Borrow the questions the papers imply (what is reinforced, what is rehearsed). Leave treatment to licensed care.",
    mechanisms: ["rumination", "habit", "regulation", "choice"],
    related: [
      { cluster: "psychology", slug: "" },
      { cluster: "research", slug: "meta-analysis" },
      { cluster: "research", slug: "systematic-reviews" },
    ],
    papers: ["nolenshoeksema2000", "wood2016", "gross1998", "kahneman1979", "hofmann2012"],
    faqs: [
      {
        q: "Is CBT proven for my problem?",
        a: "Hofmann and colleagues reviewed meta-analyses across conditions. Effects vary. Trial samples are not website users. Efficacy is not a personal prescription.",
      },
    ],
    ...DATES,
  },
  {
    cluster: "research",
    slug: "meta-analysis",
    kind: "research",
    title: "Meta-analysis",
    metaTitle: "What a Meta-Analysis Is — and What It Is Not",
    metaDescription:
      "Meta-analyses summarize many studies. They are not blog posts, not a personal prescription, and not automatically the last word.",
    intent: "research",
    kicker: "Evidence has a hierarchy",
    shortAnswer:
      "A meta-analysis statistically combines results from multiple studies on a similar question. It can be one of the stronger tools in an evidence hierarchy. It is not a guarantee, not immune to biased study pools, and not a treatment plan for a reader. MIND currently cites a review of CBT meta-analyses as an example of this level.",
    shortDefinition:
      "A quantitative synthesis of comparable studies, used to estimate an overall effect and its variability.",
    overview:
      "People say “research shows” when they mean a tweet. A meta-analysis is a specific method. Hofmann et al. (2012) reviewed meta-analyses of CBT: robust effects for many problems in clinical trials, with variation by condition and comparison — and trial populations are not website users.",
    simpleTerms:
      "It is a careful average of many tests, with caveats. It is not “science says you should.”",
    scientificExplanation:
      "Quality depends on which studies were included, heterogeneity, and publication bias. A review of meta-analyses sits one level further out and inherits those limits.",
    whatResearchShows:
      "In our library: CBT has substantial trial support across several conditions, with important variation.",
    whatResearchDoesNotProve:
      "That you should start a protocol from this page, or that non-CBT approaches are worthless.",
    whatRemainsUncertain:
      "Moderator effects (who benefits) are often the scientifically interesting part and the easiest to overclaim.",
    practicalImplications:
      "When a claim cites “a meta-analysis,” ask: of what, in whom, versus what, with what limits?",
    mechanisms: ["study pooling", "effect size", "heterogeneity"],
    related: [
      { cluster: "research", slug: "systematic-reviews" },
      { cluster: "research", slug: "psychology" },
    ],
    papers: ["hofmann2012"],
    faqs: [
      {
        q: "Is a meta-analysis always the best evidence?",
        a: "It is often high in a hierarchy for intervention questions, but a biased or outdated pool can mislead. Methods and inclusion rules matter.",
      },
    ],
    ...DATES,
  },
  {
    cluster: "research",
    slug: "systematic-reviews",
    kind: "research",
    title: "Systematic reviews",
    metaTitle: "Systematic Reviews: How MIND Treats Evidence Summaries",
    metaDescription:
      "Systematic reviews search and appraise a literature with a method. They are stronger than a single blog, and still not your brain scan.",
    intent: "research",
    kicker: "A method, not a vibe",
    shortAnswer:
      "A systematic review tries to find and appraise relevant studies with an explicit method. Several MIND library items are reviews of this kind: dopamine and reward, stress and prefrontal function, sleep and affect, habit, stress mediators, emotion circuits, working memory. They are teaching sources with stated limitations — often animal-to-human translation.",
    shortDefinition:
      "A structured survey of a literature, ideally with transparent search and inclusion rules.",
    overview:
      "Not every paper labeled “review” is equally systematic. We show study type as recorded in the seed library rather than inflating the term.",
    simpleTerms:
      "Someone read a field on purpose and wrote down what holds. We tell you where that summary cannot go.",
    scientificExplanation:
      "Reviews can be narrative or more protocol-driven. Animal-heavy circuit reviews are invaluable and easy to misuse in self-help.",
    whatResearchShows:
      "The listed reviews support mechanism-level statements in their domains, with the limitations on each card.",
    whatResearchDoesNotProve:
      "A personal biomarker. A 21-day rewrite. A diagnosis.",
    whatRemainsUncertain:
      "Where newer primary studies have moved a review’s conclusion — we date pages when we re-read, not to look fresh.",
    practicalImplications:
      "Read the limitation line on every source. That line is part of the science.",
    mechanisms: ["literature appraisal", "translation limits"],
    related: [
      { cluster: "research", slug: "meta-analysis" },
      { cluster: "research", slug: "neuroscience" },
    ],
    papers: ["berridge1998", "arnsten2009", "walker2009", "wood2016", "mcewen1998", "ledoux2000", "baddeley2003"],
    faqs: [
      {
        q: "Why cite animal work?",
        a: "Because some of the strongest circuit evidence is not from human conversation. We label the population and we do not pretend it is your anatomy.",
      },
    ],
    ...DATES,
  },
  {
    cluster: "research",
    slug: "stress-and-memory",
    kind: "research",
    title: "Stress and memory",
    metaTitle: "What Research Says About Stress and Memory",
    metaDescription:
      "What researchers studied about stress, control, and memory; how strong the evidence is; what it does not prove about your hippocampus.",
    intent: "research",
    kicker: "Timing matters",
    shortAnswer:
      "Stress can sharpen some responses and impair flexible control. Memory effects depend on timing: arousal can stamp some events and scramble working memory for others. Reviews of stress mediators and of prefrontal stress signalling support those group-level claims. They do not measure your cortisol or destroy-your-hippocampus slogans.",
    shortDefinition:
      "A research topic page on how stress physiology and control systems interact with memory processes.",
    overview:
      "What researchers studied: clinical and epidemiological reviews of stress mediators (McEwen); circuit-level stress signalling and prefrontal function (Arnsten); working memory as a limited workspace (Baddeley); sleep as a memory-and-affect factor (Walker).",
    simpleTerms:
      "A burst of stress can make some moments stick and make planning harder. Ongoing stress plus poor sleep is a common everyday version. That is not a scan of your brain.",
    scientificExplanation:
      "McEwen: mediators adaptive acutely, costly if chronic. Arnsten: stress signalling can weaken prefrontal control in models. Working memory is the workspace that rumination also occupies. Sleep restriction adds a second hit.",
    whatResearchShows:
      "Converging reviews, mostly high evidence strength in the library, with animal-to-human limits on the circuit paper.",
    whatResearchDoesNotProve:
      "Permanent single-fate anatomy claims. A personal diagnosis. That every forgotten name is “cortisol.”",
    whatRemainsUncertain:
      "Which everyday forgetfulness is encoding, retrieval, sleep, mood, or medication cannot be sorted from text.",
    practicalImplications:
      "Protect sleep. Reduce late evaluative load. Seek medical or psychological care when memory change is sudden, severe, or accompanied by other symptoms.",
    mechanisms: ["HPA mediators", "prefrontal control", "working memory", "sleep"],
    related: [
      { cluster: "neuroscience", slug: "stress" },
      { cluster: "neuroscience", slug: "memory" },
      { cluster: "research", slug: "neuroscience" },
      { cluster: "brain-and-behavior", slug: "why-we-ruminate" },
    ],
    papers: ["mcewen1998", "arnsten2009", "baddeley2003", "walker2009"],
    faqs: [
      {
        q: "Does chronic stress destroy memory?",
        a: "Chronic load is linked to sleep, control, and memory complaints in the reviewed clinical literature, with large individual differences. Destroy-your-brain slogans are overclaims.",
      },
    ],
    ...DATES,
  },
];
