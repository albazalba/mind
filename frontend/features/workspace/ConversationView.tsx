"use client";

import { FormEvent, useEffect, useRef, useState } from "react";
import { Markdown } from "@/components/Markdown";
import { api } from "@/lib/api";
import type { Message, Sidebar } from "@/lib/types";
import { RightRail } from "./RightRail";

function chunkText(text: string, size = 28): string[] {
  if (!text) return [];
  const chunks: string[] = [];
  let i = 0;
  while (i < text.length) {
    let end = Math.min(i + size, text.length);
    if (end < text.length) {
      const space = text.lastIndexOf(" ", end);
      if (space > i) end = space + 1;
    }
    chunks.push(text.slice(i, end));
    i = end;
  }
  return chunks;
}

function sleep(ms: number) {
  return new Promise<void>((resolve) => setTimeout(resolve, ms));
}

export function ConversationView({
  conversationId,
  onTitle,
}: {
  conversationId: string;
  onTitle?: (title: string) => void;
}) {
  const [messages, setMessages] = useState<Message[]>([]);
  const [draft, setDraft] = useState("");
  const [busy, setBusy] = useState(false);
  const [status, setStatus] = useState("");
  const [streamText, setStreamText] = useState("");
  const [error, setError] = useState("");
  const streamRef = useRef("");

  useEffect(() => {
    api.conversation(conversationId).then((data) => {
      setMessages(data.messages);
      onTitle?.(data.title);
    });
  }, [conversationId, onTitle]);

  const lastSidebar: Sidebar | null | undefined = [...messages]
    .reverse()
    .find((m) => m.role === "assistant" && m.structured?.sidebar)?.structured?.sidebar;

  async function revealText(full: string) {
    streamRef.current = "";
    setStreamText("");
    for (const piece of chunkText(full)) {
      streamRef.current += piece;
      setStreamText(streamRef.current);
      await sleep(28);
    }
  }

  async function send(text: string) {
    const content = text.trim();
    if (!content || busy) return;
    setBusy(true);
    setError("");
    setDraft("");
    setStatus("Starting…");
    streamRef.current = "";
    setStreamText("");
    const optimistic: Message = {
      id: `local-${Date.now()}`,
      role: "user",
      content,
      created_at: new Date().toISOString(),
    };
    setMessages((m) => [...m, optimistic]);
    try {
      await api.sendMessageStream(conversationId, content, {
        onStatus: (label) => {
          setStatus(label);
        },
        onDelta: (chunk) => {
          setStatus((prev) => (prev ? "" : prev));
          streamRef.current += chunk;
          setStreamText(streamRef.current);
        },
        onDone: async (reply, title) => {
          setStatus("");
          // If the proxy buffered the stream, recreate a visible typewriter reveal.
          if (streamRef.current.trim().length < Math.min(48, reply.content.trim().length)) {
            setStatus("Showing the analysis…");
            await revealText(reply.content);
          } else if (streamRef.current !== reply.content) {
            streamRef.current = reply.content;
            setStreamText(reply.content);
            await sleep(40);
          }
          setMessages((m) => [...m, reply]);
          streamRef.current = "";
          setStreamText("");
          setStatus("");
          if (title) onTitle?.(title);
        },
        onError: (detail) => {
          streamRef.current = "";
          setStreamText("");
          setStatus("");
          setError(detail);
        },
      });
    } catch (err) {
      streamRef.current = "";
      setStreamText("");
      setStatus("");
      setError(err instanceof Error ? err.message : "The exploration could not continue.");
    } finally {
      setBusy(false);
    }
  }

  async function onSubmit(event: FormEvent) {
    event.preventDefault();
    await send(draft);
  }

  const last = messages.filter((m) => m.role === "assistant").at(-1);
  const clarifying = last?.structured?.clarifying;

  return (
    <div className="grid min-h-screen xl:grid-cols-[minmax(0,1fr)_320px]">
      <div className="flex min-h-screen flex-col">
        <div className="mx-auto w-full max-w-2xl flex-1 px-6 py-12">
          {!messages.length && !busy ? (
            <div className="pt-10">
              <p className="font-mono text-[11px] uppercase tracking-[0.18em] text-ink-3">Exploration</p>
              <h1 className="mt-4 font-serif text-4xl tracking-tightish">What is the mind doing?</h1>
              <p className="mt-5 max-w-lg text-ink-2">
                Describe a thought, a loop, a hesitation, a relationship pattern, or a question about how the brain works. The aim is
                understanding, not a verdict.
              </p>
            </div>
          ) : null}
          <div className="space-y-14">
            {messages.map((message) => (
              <article key={message.id} className="border-t border-rule/70 pt-10 first:border-t-0 first:pt-0">
                {message.role === "user" ? (
                  <p className="font-serif text-2xl italic leading-snug tracking-tightish text-ink">
                    {message.content}
                  </p>
                ) : (
                  <div className="mt-1">
                    {message.structured?.safety?.blocked ? (
                      <p className="mb-4 font-mono text-[11px] uppercase tracking-[0.16em] text-danger">Safety</p>
                    ) : null}
                    <Markdown text={message.content} />
                    {message.structured?.experiments?.[0] ? (
                      <StartExperiment experiment={message.structured.experiments[0]} />
                    ) : null}
                  </div>
                )}
              </article>
            ))}
            {busy ? (
              <article className="border-t border-rule/70 pt-10" aria-live="polite">
                {status ? (
                  <p className="font-mono text-[11px] uppercase tracking-[0.16em] text-ink-3">{status}</p>
                ) : null}
                {streamText ? (
                  <div className={status ? "mt-4" : undefined}>
                    <Markdown text={streamText} />
                    <span className="ml-0.5 inline-block h-4 w-[2px] animate-pulse bg-ink align-middle" aria-hidden />
                  </div>
                ) : null}
              </article>
            ) : null}
          </div>
          {clarifying && !busy ? (
            <div className="mt-12 border-t border-rule pt-6">
              <p className="mb-3 font-mono text-[11px] uppercase tracking-[0.16em] text-ink-3">Choose one</p>
              <div className="space-y-0">
                {clarifying.options.map((option, i) => (
                  <button
                    key={option}
                    onClick={() => send(`${i + 1}. ${option}`)}
                    className="block w-full border-t border-rule py-3.5 text-left text-sm leading-relaxed text-ink-2 hover:text-ink"
                  >
                    <span className="mr-2 font-mono text-[11px] text-ink-4">{i + 1}.</span>
                    {option}
                  </button>
                ))}
              </div>
            </div>
          ) : null}
          {error ? <p className="mt-6 text-sm text-danger">{error}</p> : null}
        </div>
        <form onSubmit={onSubmit} className="sticky bottom-0 border-t border-rule bg-paper px-6 py-4">
          <div className="mx-auto flex max-w-2xl items-end gap-4">
            <textarea
              value={draft}
              onChange={(e) => setDraft(e.target.value)}
              rows={2}
              placeholder="Describe the experience"
              className="w-full bg-transparent outline-none"
              disabled={busy}
              onKeyDown={(e) => {
                if (e.key === "Enter" && !e.shiftKey) {
                  e.preventDefault();
                  void send(draft);
                }
              }}
            />
            <button
              type="submit"
              disabled={busy}
              className="shrink-0 font-mono text-[11px] uppercase tracking-[0.16em] text-ink-2 disabled:text-ink-4"
            >
              {busy ? "Working" : "Send"}
            </button>
          </div>
        </form>
      </div>
      <RightRail sidebar={lastSidebar} />
    </div>
  );
}

function StartExperiment({
  experiment,
}: {
  experiment: { name: string; rationale: string; protocol: string };
}) {
  const [saved, setSaved] = useState(false);
  return (
    <div className="mt-10 border-t border-rule pt-7">
      <p className="font-mono text-[11px] uppercase tracking-[0.16em] text-ink-3">Experiment</p>
      <p className="mt-3 font-serif text-xl leading-snug">{experiment.name}</p>
      {experiment.rationale ? <p className="mt-3 text-sm leading-relaxed text-ink-3">{experiment.rationale}</p> : null}
      <button
        className="mt-5 font-mono text-[11px] uppercase tracking-[0.16em] underline underline-offset-4"
        onClick={async () => {
          await api.createExperiment({
            name: experiment.name,
            rationale: experiment.rationale,
            protocol: experiment.protocol,
          });
          setSaved(true);
        }}
      >
        {saved ? "Saved to experiments" : "Keep this experiment"}
      </button>
    </div>
  );
}
