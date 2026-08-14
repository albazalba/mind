import { TrustPage } from "@/components/seo/TrustPage";
import { generatePageMetadata } from "@/lib/seo";

export const metadata = generatePageMetadata({
  title: "About MIND",
  description:
    "MIND is an educational neuroscience and psychology platform. It is not a clinician, not a diagnostic instrument, and not a crisis service.",
  path: "/about",
});

export default function AboutPage() {
  return (
    <TrustPage title="About" kicker="What this is" path="/about">
      <p>
        MIND is an educational system for exploring thoughts, emotions, and behavior through psychology and
        neuroscience. The product question is why the mind is doing what it is doing — not what a stranger on the
        internet thinks you should do next.
      </p>
      <h2 className="font-serif text-2xl text-ink">Who writes this</h2>
      <p>
        Public knowledge pages are written and maintained by the MIND editorial project. We do not list invented
        clinical credentials. Where a claim needs a source, we cite a paper that exists in the reviewed library with a
        DOI or PMID.
      </p>
      <h2 className="font-serif text-2xl text-ink">What we are not</h2>
      <p>
        Not a licensed clinic. Not a diagnostic instrument. Not a crisis service. If you are in danger, contact local
        emergency services.
      </p>
    </TrustPage>
  );
}
