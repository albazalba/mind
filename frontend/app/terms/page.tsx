import { SiteFooter } from "@/components/SiteFooter";
import { SiteHeader } from "@/components/SiteHeader";
import { generatePageMetadata } from "@/lib/seo";

export const metadata = generatePageMetadata({
  title: "Terms of use",
  description: "Educational use, medical boundaries, and acceptable use of MIND.",
  path: "/terms",
});

export default function TermsPage() {
  return (
    <>
      <SiteHeader />
      <article className="mx-auto max-w-3xl px-6 py-16">
        <p className="font-mono text-[11px] uppercase tracking-[0.2em] text-ink-3">Terms · 11 August 2026</p>
        <h1 className="mt-4 font-serif text-5xl">Terms of use</h1>
        <div className="mt-10 space-y-6 leading-relaxed text-ink-2">
          <p>
            MIND provides education about psychology and neuroscience. It does not provide medical or psychological treatment, does not
            form a clinician–patient relationship, and does not diagnose.
          </p>
          <p>
            Do not rely on MIND in an emergency. Do not use it to obtain instructions for harm. Do not treat generated text as a
            prescription or as a reason to start, stop, or change medication.
          </p>
          <p>
            You are responsible for the content you submit. Do not submit other people&apos;s private information without a lawful basis.
          </p>
        </div>
      </article>
      <SiteFooter />
    </>
  );
}
