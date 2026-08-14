import { KnowledgeArticle } from "@/components/seo/KnowledgeArticle";
import { clusterPillar } from "@/content/knowledge";
import { pillarMetadata } from "@/lib/knowledge-routes";

export const metadata = pillarMetadata("psychology");

export default function PsychologyPillarPage() {
  return <KnowledgeArticle topic={clusterPillar("psychology")} />;
}
