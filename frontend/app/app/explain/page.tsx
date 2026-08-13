"use client";

import { FormEvent, useState } from "react";
import { EvidenceBadge } from "@/components/EvidenceBadge";
import { api } from "@/lib/api";
import type { BrainChain } from "@/lib/types";

export default function ExplainPage() {
  const [experience, setExperience] = useState("Why do I feel anxious before sending an email?");
  const [chain, setChain] = useState<BrainChain | null>(null);
  const [error, setError] = useState("");
  const [busy, setBusy] = useState(false);

  async function onSubmit(event: FormEvent) {
    event.preventDefault();
    setError("");
    setBusy(true);
    try {
      setChain(await api.explainBrain(experience));
    } catch (err) {
      setError(err instanceof Error ? err.message : "Could not build the chain");
    } finally {
      setBusy(false);
    }
  }

  return (
    <main className="mx-auto max-w-2xl px-8 py-16">
      <p className="font-mono text-[11px] uppercase tracking-[0.18em] text-ink-3">Signature</p>
      <h1 className="mt-3 font-serif text-5xl tracking-tightish">Explain My Brain</h1>
      <p className="mt-5 text-ink-2">
        A model of a possible loop — trigger to reinforcement — not a scan and not a diagnosis.
      </p>
      <form onSubmit={onSubmit} className="mt-10">
        <textarea
          value={experience}
          onChange={(e) => setExperience(e.target.value)}
          rows={3}
          className="w-full border-b border-ink bg-transparent py-2 outline-none"
        />
        <button type="submit" disabled={busy} className="mt-6 font-mono text-[11px] uppercase tracking-[0.16em]">
          {busy ? "Tracing…" : "Trace the loop"}
        </button>
      </form>
      {error ? <p className="mt-6 text-sm text-danger">{error}</p> : null}
      {chain ? (
        <ol className="mt-14">
          {chain.nodes.map((node, index) => (
            <li key={node.id} className="border-t border-rule py-8">
              <p className="font-mono text-[11px] text-ink-4">{String(index + 1).padStart(2, "0")}</p>
              <h2 className="mt-2 font-serif text-2xl italic">{node.title}</h2>
              <p className="mt-3 leading-relaxed text-ink-2">{node.body}</p>
              <p className="mt-3 font-mono text-[10px] uppercase tracking-[0.14em] text-ink-4">
                {node.systems.join(" · ")} · {node.confidence}
              </p>
            </li>
          ))}
        </ol>
      ) : null}
      {chain ? (
        <aside className="mt-4 border-t border-rule pt-8">
          <EvidenceBadge level={chain.evidence_level} />
          <p className="mt-4 font-serif text-xl">{chain.interrupt.idea}</p>
          <p className="mt-4 text-sm text-ink-3">{chain.disclaimer}</p>
        </aside>
      ) : null}
    </main>
  );
}
