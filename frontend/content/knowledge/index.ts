import { BEHAVIOR_TOPICS } from "./behavior";
import { NEUROSCIENCE_TOPICS } from "./neuroscience";
import { PAPERS, papersById } from "./papers";
import { PSYCHOLOGY_TOPICS } from "./psychology";
import { RESEARCH_TOPICS } from "./research";
import type { ClusterId, KnowledgeTopic, TopicRef } from "./types";
import { pillarPath, topicPath } from "./types";

export { PAPERS, papersById, pillarPath, topicPath };
export type { ClusterId, KnowledgeTopic, TopicRef } from "./types";

export const ALL_TOPICS: KnowledgeTopic[] = [
  ...NEUROSCIENCE_TOPICS,
  ...PSYCHOLOGY_TOPICS,
  ...BEHAVIOR_TOPICS,
  ...RESEARCH_TOPICS,
];

function keyOf(cluster: ClusterId, slug: string) {
  return `${cluster}/${slug}`;
}

export const TOPIC_INDEX = new Map(ALL_TOPICS.map((topic) => [keyOf(topic.cluster, topic.slug), topic]));

export function getTopic(cluster: ClusterId, slug: string): KnowledgeTopic | undefined {
  return TOPIC_INDEX.get(keyOf(cluster, slug));
}

export function clusterChildren(cluster: ClusterId): KnowledgeTopic[] {
  return ALL_TOPICS.filter((topic) => topic.cluster === cluster && topic.slug !== "");
}

export function clusterPillar(cluster: ClusterId): KnowledgeTopic {
  const pillar = getTopic(cluster, "");
  if (!pillar) throw new Error(`Missing pillar for ${cluster}`);
  return pillar;
}

export function hrefFor(ref: TopicRef): string {
  if (!ref.slug) return pillarPath(ref.cluster);
  return topicPath(ref);
}

export function resolveRelated(topic: KnowledgeTopic): { href: string; title: string }[] {
  const out: { href: string; title: string }[] = [];
  for (const ref of topic.related) {
    const target = getTopic(ref.cluster, ref.slug);
    if (!target) {
      throw new Error(`Broken related link from ${topic.cluster}/${topic.slug || "index"} → ${ref.cluster}/${ref.slug || "index"}`);
    }
    out.push({ href: hrefFor(ref), title: target.title });
  }
  return out;
}

export function publicKnowledgePaths(): string[] {
  return ALL_TOPICS.map((topic) => hrefFor({ cluster: topic.cluster, slug: topic.slug }));
}

export function assertKnowledgeCatalog(): void {
  const paths = publicKnowledgePaths();
  const pathSet = new Set(paths);
  if (pathSet.size !== paths.length) {
    throw new Error("Duplicate knowledge URLs in catalog");
  }
  const titles = ALL_TOPICS.map((topic) => topic.metaTitle);
  if (new Set(titles).size !== titles.length) {
    throw new Error("Duplicate meta titles in knowledge catalog");
  }
  const descriptions = ALL_TOPICS.map((topic) => topic.metaDescription);
  if (new Set(descriptions).size !== descriptions.length) {
    throw new Error("Duplicate meta descriptions in knowledge catalog");
  }
  for (const topic of ALL_TOPICS) {
    resolveRelated(topic);
    for (const id of topic.papers) {
      if (!PAPERS[id]) throw new Error(`Unknown paper ${id} on ${topic.slug}`);
    }
    if (topic.shortAnswer.split(/\s+/).length < 30) {
      throw new Error(`Short answer too thin: ${topic.cluster}/${topic.slug}`);
    }
  }
}

assertKnowledgeCatalog();

/** Old flat /[slug] routes → nested canonicals. */
export const LEGACY_REDIRECTS: Record<string, string> = {
  memory: "/neuroscience/memory",
  attention: "/neuroscience/attention",
  stress: "/neuroscience/stress",
  anxiety: "/brain-and-behavior/why-we-get-anxious",
  motivation: "/psychology/motivation",
  "habit-formation": "/neuroscience/habits",
  "emotional-regulation": "/psychology/emotional-regulation",
  "sleep-and-the-brain": "/neuroscience/sleep",
  "decision-making": "/neuroscience/decision-making",
  "relationships-and-psychology": "/psychology/social-psychology",
  rumination: "/brain-and-behavior/why-we-ruminate",
  "cognitive-biases": "/psychology/cognitive-biases",
  reward: "/neuroscience/reward-system",
  learning: "/neuroscience/habits",
  emotion: "/neuroscience/emotion",
  "executive-function": "/neuroscience/attention",
  "hpa-axis": "/neuroscience/stress",
  attachment: "/psychology/attachment",
  "social-cognition": "/psychology/social-psychology",
  worry: "/brain-and-behavior/why-we-overthink",
  fear: "/brain-and-behavior/why-we-get-anxious",
  avoidance: "/brain-and-behavior/why-we-avoid-things",
  interoception: "/neuroscience/emotion",
  procrastination: "/brain-and-behavior/why-we-procrastinate",
  "depression-adjacent": "/brain-and-behavior/why-we-ruminate",
};
