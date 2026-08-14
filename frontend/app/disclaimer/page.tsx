import { TrustPage } from "@/components/seo/TrustPage";
import { generatePageMetadata } from "@/lib/seo";

export const metadata = generatePageMetadata({
  title: "Mental health disclaimer",
  description: "MIND is educational. It is not medical or psychological treatment and not a crisis service.",
  path: "/disclaimer",
});

export default function DisclaimerPage() {
  return (
    <TrustPage title="Disclaimer" kicker="Educational boundaries" path="/disclaimer">
      <p>
        Content on this website is for education. It does not create a clinician–patient relationship. It does not
        diagnose, treat, or prescribe. It cannot see your brain, blood, or sleep study.
      </p>
      <h2 className="font-serif text-2xl text-ink">Crisis</h2>
      <p>
        If you are in danger, contact local emergency services. International Association for Suicide Prevention:{" "}
        <a className="underline underline-offset-4" href="https://www.iasp.info/suicidalthoughts/">
          iasp.info
        </a>
        .
      </p>
      <h2 className="font-serif text-2xl text-ink">When to seek care</h2>
      <p>
        Sudden or severe change in memory, mood, or function; thoughts of harming yourself or others; unexplained
        physical symptoms — those belong with a licensed professional or emergency services, not with an article.
      </p>
    </TrustPage>
  );
}
