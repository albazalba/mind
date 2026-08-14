"use client";

import { useRouter } from "next/navigation";
import { FormEvent, useState } from "react";
import { api } from "@/lib/api";

export default function AppHomePage() {
  const router = useRouter();
  const [text, setText] = useState("");
  const [busy, setBusy] = useState(false);

  async function onSubmit(event: FormEvent) {
    event.preventDefault();
    if (!text.trim()) return;
    setBusy(true);
    const convo = await api.createConversation(text.trim().slice(0, 72));
    await api.sendMessage(convo.id, text.trim());
    router.push(`/app/c/${convo.id}`);
  }

  return (
    <main className="studio-scroll mx-auto max-w-2xl page-padding">
      <p className="font-mono text-[11px] uppercase tracking-[0.18em] text-ink-3">Studio</p>
      <h1 className="heading-display mt-4">What is on your mind?</h1>
      <p className="mt-5 text-base leading-relaxed text-ink-2 sm:text-lg">
        A thought, a pattern, a hesitation, a relationship, a question about the brain. We will not diagnose it. We will try to
        understand it.
      </p>
      <form onSubmit={onSubmit} className="mt-12">
        <textarea
          value={text}
          onChange={(e) => setText(e.target.value)}
          rows={5}
          className="min-h-[120px] w-full border-b border-ink bg-transparent py-3 text-base outline-none sm:text-[inherit]"
          placeholder="I know I need to study but I keep opening Instagram."
        />
        <button
          type="submit"
          disabled={busy}
          className="touch-target mt-8 border border-ink bg-ink px-6 py-3 font-mono text-[11px] uppercase tracking-[0.18em] text-paper"
        >
          {busy ? "Analyzing…" : "Begin"}
        </button>
      </form>
    </main>
  );
}
