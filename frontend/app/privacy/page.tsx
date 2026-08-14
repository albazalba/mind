import { SiteFooter } from "@/components/SiteFooter";
import { SiteHeader } from "@/components/SiteHeader";
import { generatePageMetadata } from "@/lib/seo";

export const metadata = generatePageMetadata({
  title: "Privacy",
  description: "How MIND treats conversation data, research telemetry, and deletion.",
  path: "/privacy",
});

export default function PrivacyPage() {
  return (
    <>
      <SiteHeader />
      <article className="mx-auto max-w-3xl px-6 py-16">
        <p className="font-mono text-[11px] uppercase tracking-[0.2em] text-ink-3">Policy · 11 August 2026</p>
        <h1 className="mt-4 font-serif text-5xl">Privacy</h1>
        <div className="mt-10 space-y-6 leading-relaxed text-ink-2">
          <p>
            Conversations in MIND can be among the most sensitive text a person will type into software. The product is designed around
            that fact.
          </p>
          <h2 className="font-serif text-2xl text-ink">What we collect</h2>
          <p>
            Account email, a password hash, optional display name, conversation contents you choose to store, insights and experiments
            you create, and privacy consent version. We do not need your phone number, contacts, or location to operate the core product.
          </p>
          <h2 className="font-serif text-2xl text-ink">What we do not do</h2>
          <p>
            We do not sell personal conversation data. We do not use your explorations as advertising profiles. Application logs and AI
            telemetry are separated from conversation bodies. Token counts and model names may be recorded; message text is not written
            to those logs.
          </p>
          <h2 className="font-serif text-2xl text-ink">Your controls</h2>
          <p>
            You may delete a conversation, export your data, or delete your account from Settings. Deletion removes stored
            conversations, insights, experiments, and long-term user memory associated with the account.
          </p>
          <h2 className="font-serif text-2xl text-ink">Research knowledge</h2>
          <p>
            Scientific papers and concepts are a separate store from your personal memory. Your patterns are never mixed into the public
            knowledge graph.
          </p>
          <h2 className="font-serif text-2xl text-ink">Crisis content</h2>
          <p>
            If safety systems detect high-risk language, the product may record a category and risk level in order to audit the safety
            engine. It is not intended as a clinical record, and it is not a substitute for emergency care.
          </p>
        </div>
      </article>
      <SiteFooter />
    </>
  );
}
