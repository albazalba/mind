import { KnowledgeArticle } from "@/components/seo/KnowledgeArticle";
import { clusterSlugParams, requireTopic, topicMetadata } from "@/lib/knowledge-routes";

type Props = { params: Promise<{ slug: string }> };

export function generateStaticParams() {
  return clusterSlugParams("brain-and-behavior");
}

export async function generateMetadata({ params }: Props) {
  return topicMetadata("brain-and-behavior", (await params).slug);
}

export default async function BrainBehaviorTopicPage({ params }: Props) {
  return <KnowledgeArticle topic={requireTopic("brain-and-behavior", (await params).slug)} />;
}
