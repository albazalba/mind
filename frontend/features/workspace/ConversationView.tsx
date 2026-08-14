"use client";

import { FormEvent, useEffect, useRef, useState } from "react";
import { MobileDrawer } from "@/components/layout/MobileDrawer";
import { Markdown } from "@/components/Markdown";
import { api } from "@/lib/api";
import type { Message, Sidebar } from "@/lib/types";
import { RightRail } from "./RightRail";
import { SidebarPanel } from "./SidebarPanel";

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
  const [contextOpen, setContextOpen] = useState(false);
  const streamRef = useRef("");
  const scrollRef = useRef<HTMLDivElement>(null);
  const bottomRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    api.conversation(conversationId).then((data) => {
      setMessages(data.messages);
      onTitle?.(data.title);
    });
  }, [conversationId, onTitle]);

  useEffect(() => {
    bottomRef.current?.scrollIntoView({ behavior: "smooth", block: "end" });
  }, [messages, streamText, busy]);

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
    <div className="flex min-h-0 flex-1 flex-col overflow-hidden lg:h-auto lg:min-h-0 lg:flex-none lg:overflow-visible xl:grid xl:grid-cols-[minmax(0,1fr)_320px] xl:items-start">
      <div className="flex min-h-0 flex-1 flex-col lg:block lg:min-h-0">
        <div
          ref={scrollRef}
          className="min-h-0 flex-1 overflow-y-auto overscroll-contain [-webkit-overflow-scrolling:touch] lg:overflow-visible lg:flex-none"
        >
          <div className="mx-auto w-full max-w-2xl px-4 py-8 sm:px-6 sm:py-10 md:py-12">
            {!messages.length && !busy ? (
              <div className="pt-4 sm:pt-10">
                <p className="font-mono text-[11px] uppercase tracking-[0.18em] text-ink-3">Exploration</p>
                <h1 className="heading-display mt-4">What is the mind doing?</h1>
                <p className="mt-5 max-w-lg text-base leading-relaxed text-ink-2 sm:text-lg">
                  Describe a thought, a loop, a hesitation, a relationship pattern, or a question about how the brain works. The aim is
                  understanding, not a verdict.
                </p>
              </div>
            ) : null}
            <div className="space-y-10 sm:space-y-14">
              {messages.map((message) => (
                <article key={message.id} className="border-t border-rule/70 pt-8 first:border-t-0 first:pt-0 sm:pt-10">
                  {message.role === "user" ? (
                    <p className="font-serif text-xl italic leading-snug tracking-tightish text-ink sm:text-2xl">
                      {message.content}
                    </p>
                  ) : (
                    <div className="mt-1 max-w-none">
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
                <article className="border-t border-rule/70 pt-8 sm:pt-10" aria-live="polite">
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
              <div className="mt-10 border-t border-rule pt-6 sm:mt-12">
                <p className="mb-3 font-mono text-[11px] uppercase tracking-[0.16em] text-ink-3">Choose one</p>
                <div className="space-y-0">
                  {clarifying.options.map((option, i) => (
                    <button
                      key={option}
                      type="button"
                      onClick={() => send(`${i + 1}. ${option}`)}
                      className="touch-target block w-full border-t border-rule py-3.5 text-left text-sm leading-relaxed text-ink-2 hover:text-ink"
                    >
                      <span className="mr-2 font-mono text-[11px] text-ink-4">{i + 1}.</span>
                      {option}
                    </button>
                  ))}
                </div>
              </div>
            ) : null}
            {error ? <p className="mt-6 text-sm text-danger">{error}</p> : null}
            <div ref={bottomRef} aria-hidden className="h-4" />
          </div>
        </div>

        {lastSidebar ? (
          <div className="border-t border-rule px-4 py-2 xl:hidden">
            <button
              type="button"
              onClick={() => setContextOpen(true)}
              className="touch-target w-full justify-between font-mono text-[11px] uppercase tracking-[0.16em] text-ink-2"
            >
              <span>Context & evidence</span>
              <span aria-hidden>→</span>
            </button>
          </div>
        ) : null}

        <form
          onSubmit={onSubmit}
          className="sticky bottom-0 shrink-0 border-t border-rule bg-paper/95 backdrop-blur-sm"
          style={{ paddingBottom: "max(1rem, env(safe-area-inset-bottom))" }}
        >
          <div className="mx-auto flex max-w-2xl items-end gap-3 px-4 py-3 sm:gap-4 sm:px-6 sm:py-4">
            <textarea
              value={draft}
              onChange={(e) => setDraft(e.target.value)}
              rows={2}
              placeholder="Describe the experience"
              className="min-h-[44px] w-full bg-transparent text-base outline-none sm:text-[inherit]"
              disabled={busy}
              enterKeyHint="send"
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
              className="touch-target shrink-0 font-mono text-[11px] uppercase tracking-[0.16em] text-ink-2 disabled:text-ink-4"
            >
              {busy ? "Working" : "Send"}
            </button>
          </div>
        </form>
      </div>

      <RightRail sidebar={lastSidebar} />

      <MobileDrawer open={contextOpen} onClose={() => setContextOpen(false)} title="Context & evidence" side="bottom">
        <SidebarPanel sidebar={lastSidebar} />
      </MobileDrawer>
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
    <div className="mt-8 border-t border-rule pt-6 sm:mt-10 sm:pt-7">
      <p className="font-mono text-[11px] uppercase tracking-[0.16em] text-ink-3">Experiment</p>
      <p className="mt-3 font-serif text-lg leading-snug sm:text-xl">{experiment.name}</p>
      {experiment.rationale ? <p className="mt-3 text-sm leading-relaxed text-ink-3">{experiment.rationale}</p> : null}
      <button
        type="button"
        className="touch-target mt-5 font-mono text-[11px] uppercase tracking-[0.16em] underline underline-offset-4"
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
