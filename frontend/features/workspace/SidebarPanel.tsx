"use client";

import Link from "next/link";
import { CitationCard } from "@/components/CitationCard";
import { EvidenceBadge } from "@/components/EvidenceBadge";
import { api } from "@/lib/api";
import type { Sidebar } from "@/lib/types";

export function SidebarPanel({ sidebar }: { sidebar?: Sidebar | null }) {
  if (!sidebar) {
    return (
      <p className="text-sm leading-relaxed text-ink-3">
        Concepts, mechanisms, and verified sources will appear here as the conversation develops.
      </p>
    );
  }

  return (
    <div className="space-y-8">
      <section>
        <p className="font-mono text-[11px] uppercase tracking-[0.16em] text-ink-3">Why this may happen</p>
        <p className="mt-3 text-sm leading-relaxed">{sidebar.why}</p>
        <div className="mt-3">
          <EvidenceBadge level={sidebar.evidence_level} />
        </div>
      </section>

      {sidebar.concepts?.length ? (
        <section>
          <p className="font-mono text-[11px] uppercase tracking-[0.16em] text-ink-3">Concepts</p>
          <ul className="mt-4 space-y-4">
            {sidebar.concepts.map((c) => (
              <li key={c.slug}>
                <Link href={`/${c.slug}`} className="font-serif text-lg hover:underline">
                  {c.name}
                </Link>
                <p className="mt-1 text-sm text-ink-3">{c.one_line}</p>
                <button
                  type="button"
                  className="touch-target mt-1 font-mono text-[10px] uppercase tracking-[0.14em] text-ink-4 hover:text-ink"
                  onClick={() => api.saveConcept(c.slug).catch(() => undefined)}
                >
                  Save
                </button>
              </li>
            ))}
          </ul>
        </section>
      ) : null}

      {sidebar.mechanisms?.length ? (
        <section>
          <p className="font-mono text-[11px] uppercase tracking-[0.16em] text-ink-3">Brain mechanisms</p>
          <ul className="mt-4 space-y-3">
            {sidebar.mechanisms.map((m) => (
              <li key={m.name} className="text-sm">
                <span className="text-ink">{m.name}</span>
                <span className="mt-1 block font-mono text-[10px] uppercase tracking-wider text-ink-4">{m.confidence}</span>
              </li>
            ))}
          </ul>
        </section>
      ) : null}

      {sidebar.citations?.length ? (
        <section>
          <p className="font-mono text-[11px] uppercase tracking-[0.16em] text-ink-3">Evidence</p>
          {sidebar.citations.map((c) => (
            <CitationCard key={c.doi || c.pmid || c.title} citation={c} compact />
          ))}
        </section>
      ) : null}

      {sidebar.uncertainty?.length ? (
        <section>
          <p className="font-mono text-[11px] uppercase tracking-[0.16em] text-ink-3">Uncertain</p>
          <ul className="mt-3 space-y-2 text-sm text-ink-3">
            {sidebar.uncertainty.map((u) => (
              <li key={u}>{u}</li>
            ))}
          </ul>
        </section>
      ) : null}
    </div>
  );
}
