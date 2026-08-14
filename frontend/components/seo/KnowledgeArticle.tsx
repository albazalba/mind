import Link from "next/link";
import { JsonLd } from "@/components/JsonLd";
import { Breadcrumbs } from "@/components/seo/Breadcrumbs";
import { SiteFooter } from "@/components/SiteFooter";
import { SiteHeader } from "@/components/SiteHeader";
import { clusterChildren, hrefFor, papersById, resolveRelated, type KnowledgeTopic } from "@/content/knowledge";
import { articleJsonLd, faqJsonLd } from "@/lib/jsonld";

const CLUSTER_LABEL: Record<KnowledgeTopic["cluster"], string> = {
  neuroscience: "Neuroscience",
  psychology: "Psychology",
  "brain-and-behavior": "Brain and behavior",
  research: "Research",
};

export function KnowledgeArticle({ topic }: { topic: KnowledgeTopic }) {
  const path = hrefFor({ cluster: topic.cluster, slug: topic.slug });
  const related = resolveRelated(topic);
  const papers = papersById(topic.papers);
  const crumbs = [
    { name: "Home", href: "/" },
    { name: CLUSTER_LABEL[topic.cluster], href: `/${topic.cluster}` },
    ...(topic.slug ? [{ name: topic.title, href: path }] : []),
  ];

  return (
    <>
      <JsonLd
        data={articleJsonLd({
          headline: topic.title,
          description: topic.shortDefinition,
          path,
          published: topic.published,
          modified: topic.updated,
        })}
      />
      {topic.faqs.length ? <JsonLd data={faqJsonLd(topic.faqs)} /> : null}
      <SiteHeader />
      <article className="mx-auto max-w-3xl page-padding">
        <Breadcrumbs items={crumbs} />
        <p className="mt-4 font-mono text-[11px] uppercase tracking-[0.2em] text-ink-3 sm:mt-6">{topic.kicker}</p>
        <h1 className="heading-display mt-4">{topic.title}</h1>
        <p className="mt-6 text-lg leading-relaxed text-ink-2 sm:mt-8 sm:text-xl">{topic.shortAnswer}</p>
        <p className="mt-4 font-mono text-[11px] uppercase tracking-[0.14em] text-ink-4">
          Written by MIND editorial · Reviewed {topic.reviewed} · Updated {topic.updated}
        </p>

        <section className="mt-12">
          <h2 className="font-serif text-2xl">Definition</h2>
          <p className="mt-4 leading-relaxed text-ink-2">{topic.shortDefinition}</p>
          <p className="mt-4 leading-relaxed">{topic.overview}</p>
        </section>

        <section className="mt-12">
          <h2 className="font-serif text-2xl">In simple terms</h2>
          <p className="mt-4 leading-relaxed text-ink-2">{topic.simpleTerms}</p>
        </section>

        <section className="mt-12">
          <h2 className="font-serif text-2xl">Scientific explanation</h2>
          <p className="mt-4 leading-relaxed text-ink-2">{topic.scientificExplanation}</p>
        </section>

        {topic.psychologyPerspective ? (
          <section className="mt-12">
            <h2 className="font-serif text-2xl">Psychology perspective</h2>
            <p className="mt-4 leading-relaxed text-ink-2">{topic.psychologyPerspective}</p>
          </section>
        ) : null}

        {topic.neurosciencePerspective ? (
          <section className="mt-12">
            <h2 className="font-serif text-2xl">Neuroscience perspective</h2>
            <p className="mt-4 leading-relaxed text-ink-2">{topic.neurosciencePerspective}</p>
          </section>
        ) : null}

        <section className="mt-12">
          <h2 className="font-serif text-2xl">What research shows</h2>
          <p className="mt-4 leading-relaxed text-ink-2">{topic.whatResearchShows}</p>
        </section>

        <section className="mt-12">
          <h2 className="font-serif text-2xl">What the research does not prove</h2>
          <p className="mt-4 leading-relaxed text-ink-2">{topic.whatResearchDoesNotProve}</p>
        </section>

        <section className="mt-12">
          <h2 className="font-serif text-2xl">What remains uncertain</h2>
          <p className="mt-4 leading-relaxed text-ink-2">{topic.whatRemainsUncertain}</p>
        </section>

        <section className="mt-12">
          <h2 className="font-serif text-2xl">Practical implications</h2>
          <p className="mt-4 leading-relaxed text-ink-2">{topic.practicalImplications}</p>
          <p className="mt-4 text-sm text-ink-3">
            Educational only — not a diagnosis, not a treatment plan, not a crisis service.
          </p>
        </section>

        {topic.kind === "pillar" ? (
          <nav className="mt-12" aria-label="In this cluster">
            <h2 className="font-serif text-2xl">In this cluster</h2>
            <ul className="mt-4 space-y-2">
              {clusterChildren(topic.cluster).map((child) => (
                <li key={child.slug}>
                  <Link href={hrefFor(child)} className="underline-offset-4 hover:underline">
                    {child.title}
                  </Link>
                  <span className="text-ink-3"> — {child.shortDefinition}</span>
                </li>
              ))}
            </ul>
          </nav>
        ) : null}

        {topic.mechanisms.length ? (
          <section className="mt-12">
            <h2 className="font-serif text-2xl">Related mechanisms</h2>
            <ul className="mt-4 list-disc space-y-1 pl-6 text-ink-2">
              {topic.mechanisms.map((item) => (
                <li key={item}>{item}</li>
              ))}
            </ul>
          </section>
        ) : null}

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

        {papers.length ? (
          <section className="mt-14 border-t border-rule pt-10">
            <h2 className="font-serif text-2xl">Sources</h2>
            <p className="mt-3 text-sm text-ink-3">
              Only papers with a DOI or PMID in MIND’s reviewed store. Limitations are part of the citation.
            </p>
            <ul className="mt-6 space-y-6">
              {papers.map((paper) => (
                <li key={paper.id} className="border-b border-rule pb-6">
                  <p className="font-serif text-lg">
                    {paper.title}{" "}
                    <span className="text-ink-3">
                      ({paper.year})
                    </span>
                  </p>
                  <p className="mt-1 text-sm text-ink-3">
                    {paper.authors} · {paper.journal} · {paper.studyType} · {paper.population}
                  </p>
                  <p className="mt-3 text-sm leading-relaxed text-ink-2">
                    <strong className="font-medium text-ink">Finding. </strong>
                    {paper.findings}
                  </p>
                  <p className="mt-2 text-sm leading-relaxed text-ink-3">
                    <strong className="font-medium text-ink-2">Limitation. </strong>
                    {paper.limitations}
                  </p>
                  <p className="mt-2 font-mono text-[11px] text-ink-3">
                    {paper.doi ? `DOI ${paper.doi}` : null}
                    {paper.doi && paper.pmid ? " · " : null}
                    {paper.pmid ? `PMID ${paper.pmid}` : null}{" "}
                    <a href={paper.url} className="underline underline-offset-4" rel="noopener noreferrer">
                      Source
                    </a>
                  </p>
                </li>
              ))}
            </ul>
          </section>
        ) : null}

        {related.length ? (
          <nav className="mt-16 border-t border-rule pt-8" aria-label="Related concepts">
            <p className="font-mono text-[11px] uppercase tracking-[0.16em] text-ink-3">Related</p>
            <ul className="mt-4 flex flex-wrap gap-x-6 gap-y-2">
              {related.map((item) => (
                <li key={item.href}>
                  <Link href={item.href} className="underline-offset-4 hover:underline">
                    {item.title}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>
        ) : null}
      </article>
      <SiteFooter />
    </>
  );
}
