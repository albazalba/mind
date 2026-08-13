import Link from "next/link";
import { SiteFooter } from "@/components/SiteFooter";
import { SiteHeader } from "@/components/SiteHeader";
import { JsonLd } from "@/components/JsonLd";
import { SITE } from "@/lib/seo";

const STEPS = [
  { n: "01", name: "Brain", note: "Distributed systems of prediction, control, and learning." },
  { n: "02", name: "Thought", note: "Interpretations that feel like facts." },
  { n: "03", name: "Emotion", note: "Value signals, often with a body." },
  { n: "04", name: "Behavior", note: "The move that buys relief or reward." },
  { n: "05", name: "Change", note: "A small experiment, not a new identity." },
];

export default function HomePage() {
  return (
    <>
      <JsonLd
        data={{
          "@context": "https://schema.org",
          "@type": "WebSite",
          name: "MIND",
          url: SITE.url,
          description: SITE.description,
        }}
      />
      <SiteHeader />
      <main>
        <section className="mx-auto max-w-6xl px-6 pb-24 pt-20 md:pt-28">
          <p className="font-mono text-[11px] uppercase tracking-[0.22em] text-ink-3">Neuroscience · Psychology · Evidence</p>
          <h1 className="mt-6 max-w-4xl font-serif text-5xl leading-[1.05] tracking-tightish md:text-7xl">
            Understand your mind.
          </h1>
          <p className="mt-8 max-w-2xl text-xl leading-relaxed text-ink-2">
            Explore your thoughts, emotions and behavior through the lens of neuroscience and psychology.
          </p>
          <div className="mt-12 flex flex-wrap items-center gap-8">
            <Link
              href="/register"
              className="border border-ink bg-ink px-7 py-3 font-mono text-[11px] uppercase tracking-[0.18em] text-paper"
            >
              Explore your mind
            </Link>
            <Link href="/research" className="font-mono text-[11px] uppercase tracking-[0.18em] text-ink-2 underline-offset-8 hover:underline">
              Explore the research
            </Link>
          </div>
        </section>

        <section className="border-y border-rule">
          <div className="mx-auto grid max-w-6xl md:grid-cols-5">
            {STEPS.map((step, i) => (
              <div key={step.name} className={`px-6 py-10 ${i !== 0 ? "md:border-l md:border-rule" : ""}`}>
                <p className="font-mono text-[11px] text-ink-4">{step.n}</p>
                <h2 className="mt-4 font-serif text-2xl italic">{step.name}</h2>
                <p className="mt-3 text-sm leading-relaxed text-ink-3">{step.note}</p>
              </div>
            ))}
          </div>
        </section>

        <section className="mx-auto grid max-w-6xl gap-16 px-6 py-24 md:grid-cols-2">
          <div>
            <h2 className="font-serif text-3xl tracking-tightish">Not advice. Mechanism.</h2>
            <p className="mt-5 leading-relaxed text-ink-2">
              Most products tell you what to do. MIND is built to answer a harder question: why the mind is doing this — what psychology
              describes, what neuroscience can responsibly suggest, how strong the evidence is, and what is still uncertain.
            </p>
          </div>
          <div>
            <h2 className="font-serif text-3xl tracking-tightish">Evidence has a hierarchy.</h2>
            <p className="mt-5 leading-relaxed text-ink-2">
              Meta-analyses are not blog posts. A conversation is not a brain scan. Citations appear only when a DOI or PMID exists in
              the store. Myths about dopamine, unused brains, and 21-day rewiring are treated as myths.
            </p>
          </div>
        </section>
      </main>
      <SiteFooter />
    </>
  );
}
