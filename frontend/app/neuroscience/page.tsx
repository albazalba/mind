import { KnowledgeArticle } from "@/components/seo/KnowledgeArticle";
import { clusterPillar } from "@/content/knowledge";
import { pillarMetadata } from "@/lib/knowledge-routes";

export const metadata = pillarMetadata("neuroscience");

export default function NeurosciencePillarPage() {
  return <KnowledgeArticle topic={clusterPillar("neuroscience")} />;
}
