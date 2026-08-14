import Link from "next/link";
import { SiteFooter } from "@/components/SiteFooter";
import { SiteHeader } from "@/components/SiteHeader";
import { JsonLd } from "@/components/JsonLd";
import { organizationJsonLd, websiteJsonLd } from "@/lib/jsonld";

const STEPS = [
  { n: "01", name: "Brain", note: "Distributed systems of prediction, control, and learning." },
  { n: "02", name: "Thought", note: "Interpretations that feel like facts." },
  { n: "03", name: "Emotion", note: "Value signals, often with a body." },
  { n: "04", name: "Behavior", note: "The move that buys relief or reward." },
  { n: "05", name: "Change", note: "A small experiment, not a new identity." },
];

const CLUSTERS = [
  {
    href: "/neuroscience",
    title: "Neuroscience",
    body: "Prediction, control, sleep, stress, and reward — without cartoon anatomy.",
  },
  {
    href: "/psychology",
    title: "Psychology",
    body: "Patterns of attention, learning, and emotion. Processes, not diagnoses.",
  },
  {
    href: "/brain-and-behavior",
    title: "Brain and behavior",
    body: "Lived questions: why we procrastinate, ruminate, avoid, and lose motivation.",
  },
  {
    href: "/research",
    title: "Research",
    body: "A reviewed library. Citations only when a DOI or PMID exists in the store.",
  },
];

export default function HomePage() {
  return (
    <>
      <JsonLd data={organizationJsonLd()} />
      <JsonLd data={websiteJsonLd()} />
      <SiteHeader />
      <main>
        <section className="mx-auto max-w-6xl px-4 pb-16 pt-12 sm:px-6 sm:pb-24 sm:pt-20 md:pt-28">
          <p className="font-mono text-[11px] uppercase tracking-[0.22em] text-ink-3">Neuroscience · Psychology · Evidence</p>
          <h1 className="mt-6 max-w-4xl font-serif text-4xl leading-[1.05] tracking-tightish sm:text-5xl md:text-7xl">
            Understand your mind.
          </h1>
          <p className="mt-6 max-w-2xl text-lg leading-relaxed text-ink-2 sm:mt-8 sm:text-xl">
            Explore thoughts, emotions, and behavior through neuroscience and psychology. Direct answers first,
            mechanisms second, limits always in view. Not a diagnosis.
          </p>
          <div className="mt-12 flex flex-wrap items-center gap-8">
            <Link
              href="/brain-and-behavior"
              className="touch-target border border-ink bg-ink px-7 py-3 font-mono text-[11px] uppercase tracking-[0.18em] text-paper"
            >
              Why the mind does this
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

        <section className="mx-auto max-w-6xl px-6 py-24">
          <h2 className="font-serif text-3xl tracking-tightish">A knowledge map, not a slogan</h2>
          <div className="mt-10 grid gap-8 md:grid-cols-2">
            {CLUSTERS.map((cluster) => (
              <Link key={cluster.href} href={cluster.href} className="border border-rule p-6 hover:border-ink">
                <h3 className="font-serif text-2xl">{cluster.title}</h3>
                <p className="mt-3 leading-relaxed text-ink-2">{cluster.body}</p>
              </Link>
            ))}
          </div>
        </section>

        <section className="mx-auto grid max-w-6xl gap-16 px-6 pb-24 md:grid-cols-2">
          <div>
            <h2 className="font-serif text-3xl tracking-tightish">Not advice. Mechanism.</h2>
            <p className="mt-5 leading-relaxed text-ink-2">
              Most products tell you what to do. MIND is built to answer a harder question: why the mind is doing this —
              what psychology describes, what neuroscience can responsibly suggest, how strong the evidence is, and what
              is still uncertain.
            </p>
          </div>
          <div>
            <h2 className="font-serif text-3xl tracking-tightish">Evidence has a hierarchy.</h2>
            <p className="mt-5 leading-relaxed text-ink-2">
              Meta-analyses are not blog posts. A conversation is not a brain scan. Citations appear only when a DOI or
              PMID exists in the store. Myths about dopamine, unused brains, and 21-day rewiring are treated as myths.
            </p>
          </div>
        </section>
      </main>
      <SiteFooter />
    </>
  );
}
