import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { JsonLd } from "@/components/JsonLd";
import { SiteFooter } from "@/components/SiteFooter";
import { SiteHeader } from "@/components/SiteHeader";
import { TOPIC_MAP, TOPICS } from "@/content/topics";
import { SITE } from "@/lib/seo";

type Props = { params: Promise<{ slug: string }> };

export function generateStaticParams() {
  return TOPICS.map((t) => ({ slug: t.slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const topic = TOPIC_MAP[slug];
  if (!topic) return {};
  const url = `${SITE.url}/${slug}`;
  return {
    title: topic.title,
    description: topic.definition,
    alternates: { canonical: url },
    openGraph: { title: `${topic.title} — MIND`, description: topic.definition, url, type: "article" },
    twitter: { card: "summary", title: topic.title, description: topic.definition },
  };
}

export default async function TopicPage({ params }: Props) {
  const { slug } = await params;
  const topic = TOPIC_MAP[slug];
  if (!topic) notFound();
  const url = `${SITE.url}/${slug}`;

  return (
    <>
      <JsonLd
        data={{
          "@context": "https://schema.org",
          "@type": "Article",
          headline: topic.title,
          description: topic.definition,
          dateModified: "2026-08-11",
          author: { "@type": "Organization", name: "MIND" },
          publisher: { "@type": "Organization", name: "MIND" },
          mainEntityOfPage: url,
        }}
      />
      <JsonLd
        data={{
          "@context": "https://schema.org",
          "@type": "BreadcrumbList",
          itemListElement: [
            { "@type": "ListItem", position: 1, name: "Home", item: SITE.url },
            { "@type": "ListItem", position: 2, name: topic.title, item: url },
          ],
        }}
      />
      {topic.faqs.length ? (
        <JsonLd
          data={{
            "@context": "https://schema.org",
            "@type": "FAQPage",
            mainEntity: topic.faqs.map((f) => ({
              "@type": "Question",
              name: f.q,
              acceptedAnswer: { "@type": "Answer", text: f.a },
            })),
          }}
        />
      ) : null}
      <SiteHeader />
      <article className="mx-auto max-w-3xl px-6 py-16">
        <p className="font-mono text-[11px] uppercase tracking-[0.2em] text-ink-3">{topic.kicker}</p>
        <h1 className="mt-4 font-serif text-5xl tracking-tightish">{topic.title}</h1>
        <p className="mt-8 text-xl leading-relaxed text-ink-2">{topic.definition}</p>
        <p className="mt-6 leading-relaxed">{topic.summary}</p>
        {topic.sections.map((section) => (
          <section key={section.heading} className="mt-12">
            <h2 className="font-serif text-2xl">{section.heading}</h2>
            <p className="mt-4 leading-relaxed text-ink-2">{section.body}</p>
          </section>
        ))}
        {topic.faqs.length ? (
          <section className="mt-14 border-t border-rule pt-10">
            <h2 className="font-serif text-2xl">Questions</h2>
            {topic.faqs.map((faq) => (
              <div key={faq.q} className="mt-6">
                <h3 className="font-serif text-lg">{faq.q}</h3>
                <p className="mt-2 text-ink-2">{faq.a}</p>
              </div>
            ))}
          </section>
        ) : null}
        <nav className="mt-16 border-t border-rule pt-8">
          <p className="font-mono text-[11px] uppercase tracking-[0.16em] text-ink-3">Related</p>
          <ul className="mt-4 flex flex-wrap gap-x-6 gap-y-2">
            {topic.related.filter((rel) => TOPIC_MAP[rel]).map((rel) => (
              <li key={rel}>
                <Link href={`/${rel}`} className="capitalize underline-offset-4 hover:underline">
                  {rel.replace(/-/g, " ")}
                </Link>
              </li>
            ))}
          </ul>
        </nav>
      </article>
      <SiteFooter />
    </>
  );
}
