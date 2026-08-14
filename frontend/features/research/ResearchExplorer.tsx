"use client";

import Link from "next/link";
import { FormEvent, useState } from "react";
import { CitationCard } from "@/components/CitationCard";
import { EvidenceBadge } from "@/components/EvidenceBadge";
import { api, type ResearchResult } from "@/lib/api";

const FILTERS = [
  { id: "", label: "All types" },
  { id: "meta-analysis", label: "Strongest reviews" },
  { id: "systematic-review", label: "Reviews" },
  { id: "rct", label: "Clinical trials" },
];

function isUseful(text?: string | null): text is string {
  if (!text) return false;
  const cleaned = text.trim().toLowerCase();
  if (!cleaned) return false;
  return !["none", "n/a", "na", "null", "no data available", "no relevant papers provided", "unknown"].includes(
    cleaned,
  );
}

export function ResearchExplorer() {
  const [query, setQuery] = useState("");
  const [studyType, setStudyType] = useState("");
  const [recent, setRecent] = useState(false);
  const [live, setLive] = useState(false);
  const [result, setResult] = useState<ResearchResult | null>(null);
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);
  const [searched, setSearched] = useState(false);

  async function runSearch(nextQuery = query) {
    const q = nextQuery.trim();
    if (!q || loading) return;
    setLoading(true);
    setError("");
    setSearched(true);
    try {
      const params = new URLSearchParams({ q });
      if (studyType) params.set("study_type", studyType);
      if (recent) params.set("recent", "true");
      if (live) params.set("live", "true");
      setResult(await api.research(params.toString()));
    } catch (err) {
      setResult(null);
      setError(err instanceof Error ? err.message : "Search failed. Try again in a moment.");
    } finally {
      setLoading(false);
    }
  }

  async function onSubmit(event: FormEvent) {
    event.preventDefault();
    await runSearch();
  }

  const papers = result?.papers ?? [];
  const livePapers = result?.live ?? [];
  const mechanisms = (result?.mechanisms ?? []).filter(isUseful);
  const concepts = result?.concepts ?? [];
  const hasLibraryHit = papers.length > 0 || concepts.length > 0 || mechanisms.length > 0;

  return (
    <div className="mt-10">
      <form onSubmit={onSubmit} className="border-b border-ink pb-4">
        <label className="block">
          <span className="font-mono text-[11px] uppercase tracking-[0.16em] text-ink-3">Your question</span>
          <input
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            className="mt-3 w-full bg-transparent font-serif text-xl outline-none placeholder:text-ink-4 sm:text-2xl"
            placeholder="Example: How does chronic stress affect memory?"
            autoComplete="off"
          />
        </label>
        <div className="-mx-1 mt-6 overflow-x-auto pb-1">
          <div className="flex min-w-max items-center gap-2 px-1 font-mono text-[11px] uppercase tracking-[0.14em] text-ink-3 sm:flex-wrap sm:gap-x-4 sm:gap-y-3">
            {FILTERS.map((f) => (
              <button
                key={f.id || "all"}
                type="button"
                onClick={() => setStudyType(f.id)}
                className={`touch-target shrink-0 ${studyType === f.id ? "text-ink underline underline-offset-4" : "hover:text-ink"}`}
              >
                {f.label}
              </button>
            ))}
            <button
              type="button"
              onClick={() => setRecent((v) => !v)}
              className={`touch-target shrink-0 ${recent ? "text-ink underline underline-offset-4" : "hover:text-ink"}`}
            >
              Newer only
            </button>
            <button
              type="button"
              onClick={() => setLive((v) => !v)}
              className={`touch-target shrink-0 ${live ? "text-ink underline underline-offset-4" : "hover:text-ink"}`}
              title="Also search PubMed. Those results are not our reviewed library."
            >
              Also search PubMed
            </button>
          </div>
        </div>
        <button
          type="submit"
          disabled={loading || !query.trim()}
          className="touch-target mt-4 w-full border border-ink bg-ink px-4 py-3 font-mono text-[11px] uppercase tracking-[0.14em] text-paper disabled:opacity-40 sm:mt-6 sm:w-auto"
        >
          {loading ? "Searching…" : "Search"}
        </button>
        <p className="mt-4 max-w-2xl text-sm leading-relaxed text-ink-3">
          Start with our reviewed library. Turn on <span className="text-ink">Also search PubMed</span> only if you want
          extra live results that have not been checked by MIND yet.
        </p>
      </form>

      {!searched && !loading ? (
        <div className="mt-12 max-w-xl">
          <p className="font-mono text-[11px] uppercase tracking-[0.16em] text-ink-3">Try asking</p>
          <ul className="mt-4 space-y-3">
            {[
              "How does chronic stress affect memory?",
              "What is rumination?",
              "How do habits form in the brain?",
            ].map((example) => (
              <li key={example}>
                <button
                  type="button"
                  className="text-left font-serif text-lg italic text-ink-2 underline-offset-4 hover:text-ink hover:underline"
                  onClick={() => {
                    setQuery(example);
                    void runSearch(example);
                  }}
                >
                  {example}
                </button>
              </li>
            ))}
          </ul>
        </div>
      ) : null}

      {error ? <p className="mt-8 text-sm text-danger">{error}</p> : null}

      {result ? (
        <div className="mt-12 grid gap-14 lg:grid-cols-[minmax(0,1.35fr)_minmax(240px,0.75fr)]">
          <div>
            <section>
              <p className="font-mono text-[11px] uppercase tracking-[0.16em] text-ink-3">In plain words</p>
              <p className="mt-3 text-lg leading-relaxed text-ink">
                {isUseful(result.short_answer)
                  ? result.short_answer
                  : hasLibraryHit
                    ? "We found related ideas in the library, but not enough reviewed papers to answer confidently yet."
                    : "Nothing close enough turned up in the reviewed library yet."}
              </p>
              {!papers.length ? (
                <p className="mt-4 text-sm leading-relaxed text-ink-3">
                  {live
                    ? "No reviewed papers matched. Check PubMed results below — treat them carefully."
                    : "Tip: turn on “Also search PubMed”, or try a shorter phrase like “stress memory”."}
                </p>
              ) : null}
            </section>

            {concepts.length ? (
              <section className="mt-12 border-t border-rule pt-8">
                <p className="font-mono text-[11px] uppercase tracking-[0.16em] text-ink-3">Related ideas</p>
                <ul className="mt-5 space-y-6">
                  {concepts.slice(0, 4).map((c) => (
                    <li key={c.slug}>
                      <Link href={`/${c.slug}`} className="font-serif text-xl hover:underline">
                        {c.name}
                      </Link>
                      <p className="mt-2 text-sm leading-relaxed text-ink-2">{c.definition}</p>
                    </li>
                  ))}
                </ul>
              </section>
            ) : null}

            {mechanisms.length ? (
              <section className="mt-12 border-t border-rule pt-8">
                <p className="font-mono text-[11px] uppercase tracking-[0.16em] text-ink-3">What may be going on</p>
                <ul className="mt-5 list-disc space-y-3 pl-5 text-ink-2">
                  {mechanisms.map((m) => (
                    <li key={m} className="leading-relaxed pl-1">
                      {m}
                    </li>
                  ))}
                </ul>
              </section>
            ) : null}

            <section className="mt-12 border-t border-rule pt-8">
              <p className="font-mono text-[11px] uppercase tracking-[0.16em] text-ink-3">Reviewed papers in MIND</p>
              {papers.length ? (
                papers.map((paper) => (
                  <CitationCard key={paper.doi || paper.pmid || paper.title} citation={paper} />
                ))
              ) : (
                <p className="mt-4 text-sm leading-relaxed text-ink-3">
                  No reviewed paper matched this question yet. That does not mean the topic is unimportant — only that it
                  is not in our checked set.
                </p>
              )}
            </section>

            {livePapers.length ? (
              <section className="mt-12 border-t border-rule pt-8">
                <p className="font-mono text-[11px] uppercase tracking-[0.16em] text-ink-3">PubMed results (not reviewed by MIND)</p>
                <p className="mt-3 text-sm text-ink-3">
                  These came straight from PubMed. They are useful leads, not trusted library entries.
                </p>
                {livePapers.map((paper) => (
                  <CitationCard key={paper.pmid || paper.title} citation={paper} />
                ))}
              </section>
            ) : null}
          </div>

          <aside className="border-t border-rule pt-8 lg:border-t-0 lg:border-l lg:pt-0 lg:pl-8">
            <p className="font-mono text-[11px] uppercase tracking-[0.16em] text-ink-3">How sure are we?</p>
            <div className="mt-4">
              <EvidenceBadge level={result.evidence_strength} />
            </div>
            <p className="mt-3 text-sm leading-relaxed text-ink-2">
              {papers.length
                ? `${papers.length} reviewed paper${papers.length === 1 ? "" : "s"} matched.`
                : "No reviewed papers matched, so confidence stays low."}
            </p>
            {isUseful(result.disagreement) ? (
              <div className="mt-8">
                <p className="font-mono text-[11px] uppercase tracking-[0.16em] text-ink-3">Where experts disagree</p>
                <p className="mt-3 text-sm leading-relaxed text-ink-2">{result.disagreement}</p>
              </div>
            ) : null}
            {isUseful(result.limitations) ? (
              <div className="mt-8">
                <p className="font-mono text-[11px] uppercase tracking-[0.16em] text-ink-3">Limits</p>
                <p className="mt-3 text-sm leading-relaxed text-ink-3">{result.limitations}</p>
              </div>
            ) : null}
            <p className="mt-10 text-xs leading-relaxed text-ink-4">
              Educational only. Not medical advice. Prefer reviewed papers over live PubMed hits when they differ.
            </p>
          </aside>
        </div>
      ) : null}
    </div>
  );
}
