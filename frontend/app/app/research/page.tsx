import { ResearchExplorer } from "@/features/research/ResearchExplorer";

export default function AppResearchPage() {
  return (
    <main className="studio-scroll mx-auto max-w-4xl page-padding">
      <p className="font-mono text-[11px] uppercase tracking-[0.18em] text-ink-3">Find the science</p>
      <h1 className="heading-display mt-3">Research</h1>
      <p className="mt-5 max-w-2xl text-lg leading-relaxed text-ink-2">
        Ask a question. See related ideas and any reviewed papers MIND already trusts.
      </p>
      <ResearchExplorer />
    </main>
  );
}
