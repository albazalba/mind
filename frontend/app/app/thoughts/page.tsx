"use client";

import { FormEvent, useState } from "react";
import { api, type ThoughtResult } from "@/lib/api";

export default function ThoughtsPage() {
  const [thought, setThought] = useState("I think everyone at work thinks I'm incompetent.");
  const [situation, setSituation] = useState("");
  const [result, setResult] = useState<ThoughtResult | null>(null);
  const [busy, setBusy] = useState(false);

  async function onSubmit(event: FormEvent) {
    event.preventDefault();
    setBusy(true);
    try {
      setResult(await api.thoughtExplorer(thought, situation || undefined));
    } finally {
      setBusy(false);
    }
  }

  return (
    <main className="mx-auto max-w-2xl px-8 py-16">
      <p className="font-mono text-[11px] uppercase tracking-[0.18em] text-ink-3">Cognition</p>
      <h1 className="mt-3 font-serif text-5xl tracking-tightish">Thought Explorer</h1>
      <p className="mt-5 text-ink-2">Separate a sticky thought from the situation, the evidence, and the move it produces.</p>
      <form onSubmit={onSubmit} className="mt-10 space-y-6">
        <label className="block">
          <span className="font-mono text-[11px] uppercase tracking-[0.16em] text-ink-3">The thought</span>
          <textarea value={thought} onChange={(e) => setThought(e.target.value)} rows={3} className="mt-2 w-full border-b border-ink bg-transparent outline-none" />
        </label>
        <label className="block">
          <span className="font-mono text-[11px] uppercase tracking-[0.16em] text-ink-3">Situation (observable)</span>
          <input value={situation} onChange={(e) => setSituation(e.target.value)} className="mt-2 w-full border-b border-rule bg-transparent py-2 outline-none" />
        </label>
        <button type="submit" disabled={busy} className="font-mono text-[11px] uppercase tracking-[0.16em]">
          {busy ? "Separating…" : "Separate"}
        </button>
      </form>
      {result ? (
        <div className="mt-14 space-y-8">
          <Block k="Situation" v={result.situation} />
          <Block k="Thought" v={result.thought} />
          <Block k="Interpretation" v={result.interpretation} />
          <List k="Evidence that seems to support it" items={result.evidence_for} />
          <List k="Missing or contrary" items={result.evidence_against_or_missing} />
          <List k="Alternative explanations" items={result.alternatives} />
          <Block k="Emotion" v={result.emotion} />
          <Block k="Behavior" v={result.behavior} />
          <Block k="Outcome" v={result.outcome} />
          {result.next_question ? <Block k="Still needed" v={result.next_question} /> : null}
          <p className="text-sm text-ink-3">{result.disclaimer}</p>
        </div>
      ) : null}
    </main>
  );
}

function Block({ k, v }: { k: string; v: string }) {
  return (
    <section className="border-t border-rule pt-6">
      <p className="font-mono text-[11px] uppercase tracking-[0.16em] text-ink-3">{k}</p>
      <p className="mt-2 leading-relaxed">{v}</p>
    </section>
  );
}

function List({ k, items }: { k: string; items: string[] }) {
  return (
    <section className="border-t border-rule pt-6">
      <p className="font-mono text-[11px] uppercase tracking-[0.16em] text-ink-3">{k}</p>
      <ul className="mt-3 list-disc space-y-2 pl-5">
        {items.map((item) => (
          <li key={item}>{item}</li>
        ))}
      </ul>
    </section>
  );
}
