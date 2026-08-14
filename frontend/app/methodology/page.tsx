import { TrustPage } from "@/components/seo/TrustPage";
import { generatePageMetadata } from "@/lib/seo";

export const metadata = generatePageMetadata({
  title: "Research methodology",
  description: "How MIND evaluates scientific evidence, citations, and AI-generated explanations.",
  path: "/methodology",
});

export default function MethodologyPage() {
  return (
    <TrustPage title="Research methodology" kicker="How evidence is handled" path="/methodology">
      <p>
        Scientific knowledge and personal conversational memory are stored separately. Public pages and the research
        explorer draw from a reviewed library. Your conversations are never mixed into that library.
      </p>
      <h2 className="font-serif text-2xl text-ink">Citation rule</h2>
      <p>
        A citation is shown only when a DOI or PMID exists in the store. Study type, population, main finding, and
        limitations are part of the record. We do not generate fake authors, journals, or DOIs.
      </p>
      <h2 className="font-serif text-2xl text-ink">AI methodology</h2>
      <p>
        In the studio, a multi-stage pipeline (intent, retrieval, reasoning, safety) produces educational replies. The
        safety gate is not optional. Public SEO pages are curated content, not live chat dumps.
      </p>
      <h2 className="font-serif text-2xl text-ink">Evidence language</h2>
      <p>
        Meta-analyses and systematic reviews are not blog posts. Animal electrophysiology is not your anatomy. We say
        so on the page.
      </p>
    </TrustPage>
  );
}
