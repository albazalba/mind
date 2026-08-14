import { KnowledgeArticle } from "@/components/seo/KnowledgeArticle";
import { clusterSlugParams, requireTopic, topicMetadata } from "@/lib/knowledge-routes";

type Props = { params: Promise<{ slug: string }> };

export function generateStaticParams() {
  return clusterSlugParams("psychology");
}

export async function generateMetadata({ params }: Props) {
  return topicMetadata("psychology", (await params).slug);
}

export default async function PsychologyTopicPage({ params }: Props) {
  return <KnowledgeArticle topic={requireTopic("psychology", (await params).slug)} />;
}
