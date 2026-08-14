import { KnowledgeArticle } from "@/components/seo/KnowledgeArticle";
import { clusterSlugParams, requireTopic, topicMetadata } from "@/lib/knowledge-routes";

type Props = { params: Promise<{ slug: string }> };

export function generateStaticParams() {
  return clusterSlugParams("neuroscience");
}

export async function generateMetadata({ params }: Props) {
  return topicMetadata("neuroscience", (await params).slug);
}

export default async function NeuroscienceTopicPage({ params }: Props) {
  return <KnowledgeArticle topic={requireTopic("neuroscience", (await params).slug)} />;
}
