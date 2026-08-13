import type { Metadata } from "next";
import { SiteFooter } from "@/components/SiteFooter";
import { SiteHeader } from "@/components/SiteHeader";
import { ResearchExplorer } from "@/features/research/ResearchExplorer";

export const metadata: Metadata = {
  title: "Research",
  description: "Ask a question about the brain or mind and see what MIND’s reviewed literature says.",
  alternates: { canonical: "/research" },
};

export default function ResearchPage() {
  return (
    <>
      <SiteHeader />
      <main className="mx-auto max-w-5xl px-6 py-16">
        <p className="font-mono text-[11px] uppercase tracking-[0.2em] text-ink-3">Find the science</p>
        <h1 className="mt-3 font-serif text-5xl tracking-tightish">Research</h1>
        <p className="mt-6 max-w-2xl text-lg leading-relaxed text-ink-2">
          Ask how something in the mind or brain might work. MIND looks in its <strong className="font-medium text-ink">reviewed
          paper library</strong> first, then can optionally check PubMed for extra leads.
        </p>
        <ResearchExplorer />
      </main>
      <SiteFooter />
    </>
  );
}
