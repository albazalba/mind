"use client";

import { FormEvent, useEffect, useState } from "react";
import { api } from "@/lib/api";
import type { Experiment } from "@/lib/types";

export default function ExperimentsPage() {
  const [items, setItems] = useState<Experiment[]>([]);
  const [open, setOpen] = useState<string | null>(null);

  useEffect(() => {
    api.experiments().then(setItems);
  }, []);

  return (
    <main className="mx-auto max-w-2xl px-8 py-16">
      <p className="font-mono text-[11px] uppercase tracking-[0.18em] text-ink-3">Learning</p>
      <h1 className="mt-3 font-serif text-5xl tracking-tightish">Behavioral experiments</h1>
      <p className="mt-5 text-ink-2">Predict, try, observe. Advice that is never tested stays folklore.</p>
      <ul className="mt-12 space-y-10">
        {items.map((item) => (
          <li key={item.id} className="border-t border-rule pt-8">
            <p className="font-mono text-[11px] uppercase tracking-[0.14em] text-ink-4">{item.status}</p>
            <h2 className="mt-2 font-serif text-2xl">{item.name}</h2>
            <p className="mt-2 text-sm text-ink-3">{item.rationale}</p>
            <p className="mt-4">{item.protocol}</p>
            <button
              className="mt-4 font-mono text-[11px] uppercase tracking-[0.16em] underline underline-offset-4"
              onClick={() => setOpen(open === item.id ? null : item.id)}
            >
              Log prediction and outcome
            </button>
            {open === item.id ? <ExperimentLog item={item} onSaved={setItems} /> : null}
          </li>
        ))}
        {!items.length ? <li className="text-ink-3">No experiments yet. Keep one from a conversation, or create below.</li> : null}
      </ul>
      <NewExperiment
        onCreate={(created) => {
          setItems((items) => [created, ...items]);
        }}
      />
    </main>
  );
}

function ExperimentLog({
  item,
  onSaved,
}: {
  item: Experiment;
  onSaved: (items: Experiment[]) => void;
}) {
  const [prediction, setPrediction] = useState(item.prediction || "");
  const [outcome, setOutcome] = useState(item.outcome || "");
  const [reflection, setReflection] = useState(item.reflection || "");

  async function save() {
    await api.updateExperiment(item.id, { prediction, outcome, reflection, status: outcome ? "completed" : "active" });
    onSaved(await api.experiments());
  }

  return (
    <div className="mt-6 space-y-4">
      <Field label="Prediction — what do you expect will happen?" value={prediction} onChange={setPrediction} />
      <Field label="What actually happened?" value={outcome} onChange={setOutcome} />
      <Field label="What did you learn?" value={reflection} onChange={setReflection} />
      <button onClick={save} className="font-mono text-[11px] uppercase tracking-[0.16em]">
        Save log
      </button>
    </div>
  );
}

function NewExperiment({ onCreate }: { onCreate: (e: Experiment) => void }) {
  const [name, setName] = useState("");
  const [protocol, setProtocol] = useState("");

  async function onSubmit(event: FormEvent) {
    event.preventDefault();
    const created = await api.createExperiment({ name, protocol, rationale: "" });
    onCreate(created);
    setName("");
    setProtocol("");
  }

  return (
    <form onSubmit={onSubmit} className="mt-16 border-t border-rule pt-10">
      <p className="font-mono text-[11px] uppercase tracking-[0.16em] text-ink-3">Design one</p>
      <input value={name} onChange={(e) => setName(e.target.value)} placeholder="Name" className="mt-4 w-full border-b border-rule bg-transparent py-2 outline-none" required />
      <textarea value={protocol} onChange={(e) => setProtocol(e.target.value)} placeholder="Protocol" rows={3} className="mt-4 w-full border-b border-rule bg-transparent outline-none" required />
      <button type="submit" className="mt-6 font-mono text-[11px] uppercase tracking-[0.16em]">
        Add
      </button>
    </form>
  );
}

function Field({ label, value, onChange }: { label: string; value: string; onChange: (v: string) => void }) {
  return (
    <label className="block">
      <span className="font-mono text-[11px] uppercase tracking-[0.14em] text-ink-3">{label}</span>
      <textarea value={value} onChange={(e) => onChange(e.target.value)} rows={2} className="mt-2 w-full border-b border-rule bg-transparent outline-none" />
    </label>
  );
}
