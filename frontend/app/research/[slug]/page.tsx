import { KnowledgeArticle } from "@/components/seo/KnowledgeArticle";
import { clusterSlugParams, requireTopic, topicMetadata } from "@/lib/knowledge-routes";

type Props = { params: Promise<{ slug: string }> };

export function generateStaticParams() {
  return clusterSlugParams("research");
}

export async function generateMetadata({ params }: Props) {
  return topicMetadata("research", (await params).slug);
}

export default async function ResearchTopicPage({ params }: Props) {
  return <KnowledgeArticle topic={requireTopic("research", (await params).slug)} />;
}
