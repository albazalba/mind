export type ClusterId = "neuroscience" | "psychology" | "brain-and-behavior" | "research";

export type SearchIntent =
  | "informational"
  | "explanatory"
  | "scientific"
  | "comparative"
  | "research"
  | "practical"
  | "exploratory";

export type PageKind = "pillar" | "concept" | "question" | "research";

export type PaperId =
  | "schultz1997"
  | "berridge1998"
  | "nolenshoeksema2000"
  | "hofmann2012"
  | "arnsten2009"
  | "walker2009"
  | "wood2016"
  | "mcewen1998"
  | "pessoa2008"
  | "ledoux2000"
  | "baddeley2003"
  | "kahneman1979"
  | "gross1998";

export type KnowledgePaper = {
  id: PaperId;
  title: string;
  authors: string;
  year: number;
  journal: string;
  studyType: string;
  population: string;
  findings: string;
  limitations: string;
  evidenceStrength: "high" | "moderate";
  doi?: string;
  pmid?: string;
  url: string;
};

export type TopicRef = {
  cluster: ClusterId;
  slug: string;
};

export type KnowledgeTopic = {
  cluster: ClusterId;
  slug: string;
  kind: PageKind;
  title: string;
  /** 50–70 character title tag (concept first). */
  metaTitle: string;
  metaDescription: string;
  intent: SearchIntent;
  kicker: string;
  /** 40–80 word featured-snippet answer. */
  shortAnswer: string;
  shortDefinition: string;
  overview: string;
  simpleTerms: string;
  scientificExplanation: string;
  psychologyPerspective?: string;
  neurosciencePerspective?: string;
  whatResearchShows: string;
  whatResearchDoesNotProve: string;
  whatRemainsUncertain: string;
  practicalImplications: string;
  mechanisms: string[];
  related: TopicRef[];
  papers: PaperId[];
  faqs: { q: string; a: string }[];
  published: string;
  updated: string;
  reviewed: string;
};

export function topicPath(topic: TopicRef): string {
  return `/${topic.cluster}/${topic.slug}`;
}

export function pillarPath(cluster: ClusterId): string {
  return `/${cluster}`;
}
