import { ResearchExplorer } from "@/features/research/ResearchExplorer";

export default function AppResearchPage() {
  return (
    <main className="mx-auto max-w-4xl px-8 py-16">
      <p className="font-mono text-[11px] uppercase tracking-[0.18em] text-ink-3">Find the science</p>
      <h1 className="mt-3 font-serif text-5xl tracking-tightish">Research</h1>
      <p className="mt-5 max-w-2xl text-lg leading-relaxed text-ink-2">
        Ask a question. See related ideas and any reviewed papers MIND already trusts.
      </p>
      <ResearchExplorer />
    </main>
  );
}
