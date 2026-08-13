"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import { api } from "@/lib/api";
import type { Insight } from "@/lib/types";

export default function InsightsPage() {
  const [items, setItems] = useState<Insight[]>([]);
  const [correction, setCorrection] = useState<Record<string, string>>({});

  async function refresh() {
    setItems(await api.insights());
  }

  useEffect(() => {
    refresh();
  }, []);

  return (
    <main className="mx-auto max-w-2xl px-8 py-16">
      <p className="font-mono text-[11px] uppercase tracking-[0.18em] text-ink-3">Hypotheses</p>
      <h1 className="mt-3 font-serif text-5xl tracking-tightish">Insights</h1>
      <p className="mt-5 text-ink-2">
        Observations drawn from repeated themes. They are not diagnoses. Reject or correct anything that is wrong — the system should
        learn the correction.
      </p>
      <ul className="mt-12 space-y-10">
        {items.map((item) => (
          <li key={item.id} className="border-t border-rule pt-8">
            <p className="font-mono text-[11px] uppercase tracking-[0.14em] text-ink-4">
              {item.type} · {item.status}
            </p>
            <p className="mt-3 font-serif text-2xl leading-snug">{item.statement}</p>
            <p className="mt-3 text-sm text-ink-3">{item.rationale}</p>
            {item.correction ? <p className="mt-3 text-sm italic">Correction: {item.correction}</p> : null}
            <div className="mt-5 flex flex-wrap gap-5 font-mono text-[11px] uppercase tracking-[0.14em]">
              <button onClick={() => api.updateInsight(item.id, "saved").then(refresh)}>Save</button>
              <button onClick={() => api.updateInsight(item.id, "rejected").then(refresh)}>Reject</button>
              <Link href="/app/explain">Explore</Link>
            </div>
            <div className="mt-4 flex gap-3">
              <input
                value={correction[item.id] || ""}
                onChange={(e) => setCorrection((c) => ({ ...c, [item.id]: e.target.value }))}
                placeholder="Correct this hypothesis"
                className="w-full border-b border-rule bg-transparent py-1 text-sm outline-none"
              />
              <button
                className="shrink-0 font-mono text-[11px] uppercase tracking-[0.14em]"
                onClick={() => api.updateInsight(item.id, "corrected", correction[item.id]).then(refresh)}
              >
                Correct
              </button>
            </div>
          </li>
        ))}
        {!items.length ? (
          <li className="text-ink-3">Insights appear after several explorations have something in common.</li>
        ) : null}
      </ul>
    </main>
  );
}
