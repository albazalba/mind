import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { clusterChildren, clusterPillar, getTopic, hrefFor, type ClusterId } from "@/content/knowledge";
import { generatePageMetadata } from "@/lib/seo";

export function clusterSlugParams(cluster: ClusterId) {
  return clusterChildren(cluster).map((topic) => ({ slug: topic.slug }));
}

export function pillarMetadata(cluster: ClusterId): Metadata {
  const topic = clusterPillar(cluster);
  return generatePageMetadata({
    title: topic.metaTitle,
    description: topic.metaDescription,
    path: hrefFor(topic),
    type: "article",
    published: topic.published,
    modified: topic.updated,
  });
}

export async function topicMetadata(cluster: ClusterId, slug: string): Promise<Metadata> {
  const topic = getTopic(cluster, slug);
  if (!topic) return {};
  return generatePageMetadata({
    title: topic.metaTitle,
    description: topic.metaDescription,
    path: hrefFor(topic),
    type: "article",
    published: topic.published,
    modified: topic.updated,
  });
}

export function requireTopic(cluster: ClusterId, slug: string) {
  const topic = getTopic(cluster, slug);
  if (!topic) notFound();
  return topic;
}
