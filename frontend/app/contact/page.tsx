import { TrustPage } from "@/components/seo/TrustPage";
import { generatePageMetadata } from "@/lib/seo";

export const metadata = generatePageMetadata({
  title: "Contact MIND",
  description: "How to reach MIND about editorial, privacy, or product questions. Do not send crisis information here.",
  path: "/contact",
});

export default function ContactPage() {
  return (
    <TrustPage title="Contact" kicker="Editorial and product" path="/contact">
      <p>
        This project does not offer clinical consultations by email. Do not send crisis information, health records, or
        conversation transcripts to a public form that does not exist yet.
      </p>
      <p>
        For privacy requests, use in-product Settings (export or delete) once you have an account. For editorial
        corrections to a public page, open an issue on the project repository if it is available to you, or use the
        product’s support channel when published.
      </p>
      <p>
        If you are in danger, skip this page and contact local emergency services. See the{" "}
        <a className="underline underline-offset-4" href="https://www.iasp.info/suicidalthoughts/">
          IASP resource
        </a>
        .
      </p>
    </TrustPage>
  );
}
