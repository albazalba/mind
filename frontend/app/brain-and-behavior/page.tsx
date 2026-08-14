import { KnowledgeArticle } from "@/components/seo/KnowledgeArticle";
import { clusterPillar } from "@/content/knowledge";
import { pillarMetadata } from "@/lib/knowledge-routes";

export const metadata = pillarMetadata("brain-and-behavior");

export default function BrainBehaviorPillarPage() {
  return <KnowledgeArticle topic={clusterPillar("brain-and-behavior")} />;
}
