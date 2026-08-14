import type { Metadata } from "next";
import Link from "next/link";
import { SiteFooter } from "@/components/SiteFooter";
import { SiteHeader } from "@/components/SiteHeader";
import { Breadcrumbs } from "@/components/seo/Breadcrumbs";
import { clusterChildren } from "@/content/knowledge";
import { ResearchExplorer } from "@/features/research/ResearchExplorer";
import { generatePageMetadata } from "@/lib/seo";

type Props = { searchParams: Promise<{ q?: string }> };

export async function generateMetadata({ searchParams }: Props): Promise<Metadata> {
  const query = (await searchParams).q;
  if (query) {
    return generatePageMetadata({
      title: "Research search",
      description: "Internal research search results.",
      path: "/research",
      index: false,
    });
  }
  return generatePageMetadata({
    title: "Research: Reviewed Neuroscience and Psychology Literature",
    description:
      "Ask a question against MIND’s reviewed paper library, or read curated pages on neuroscience, psychology, meta-analysis, and stress and memory.",
    path: "/research",
  });
}

export default function ResearchPage() {
  const researchPages = clusterChildren("research");
  return (
    <>
      <SiteHeader />
      <main className="mx-auto max-w-5xl page-padding">
        <Breadcrumbs
          items={[
            { name: "Home", href: "/" },
            { name: "Research", href: "/research" },
          ]}
        />
        <p className="mt-4 font-mono text-[11px] uppercase tracking-[0.2em] text-ink-3 sm:mt-6">Find the science</p>
        <h1 className="heading-display mt-3">Research</h1>
        <p className="mt-5 max-w-2xl text-base leading-relaxed text-ink-2 sm:mt-6 sm:text-lg">
          Ask how something in the mind or brain might work. MIND looks in its{" "}
          <strong className="font-medium text-ink">reviewed paper library</strong> first. Citations appear only when a DOI
          or PMID exists in that store. Search results are not indexed.
        </p>
        <nav className="mt-10 grid gap-4 md:grid-cols-2" aria-label="Research topics">
          {researchPages.map((page) => (
            <Link key={page.slug} href={`/research/${page.slug}`} className="border border-rule p-5 hover:border-ink">
              <h2 className="font-serif text-2xl">{page.title}</h2>
              <p className="mt-2 text-sm leading-relaxed text-ink-3">{page.shortDefinition}</p>
            </Link>
          ))}
        </nav>
        <ResearchExplorer />
      </main>
      <SiteFooter />
    </>
  );
}
