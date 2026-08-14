import { TrustPage } from "@/components/seo/TrustPage";
import { generatePageMetadata } from "@/lib/seo";

export const metadata = generatePageMetadata({
  title: "Editorial policy",
  description: "How MIND writes about the mind: no fabricated citations, no diagnoses, no keyword stuffing.",
  path: "/editorial",
});

export default function EditorialPage() {
  return (
    <TrustPage title="Editorial policy" kicker="How pages are written" path="/editorial">
      <p>Public pages must be useful to a person first and extractable by search systems second. Those goals usually agree: short direct answers, then mechanism, then limits.</p>
      <h2 className="font-serif text-2xl text-ink">Rules</h2>
      <ul className="list-disc space-y-2 pl-6">
        <li>Do not invent citations. If there is no DOI or PMID in the store, there is no paper.</li>
        <li>Do not diagnose. Process language stays hypothetical.</li>
        <li>Distinguish evidence from interpretation. Every major page has a “does not prove” section.</li>
        <li>Do not change dates merely to look fresh. Dates move when the conclusion or sources move.</li>
        <li>Do not mass-generate thin URLs. A page that cannot teach should not ship.</li>
      </ul>
    </TrustPage>
  );
}
