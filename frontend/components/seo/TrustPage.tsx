import { SiteFooter } from "@/components/SiteFooter";
import { SiteHeader } from "@/components/SiteHeader";
import { Breadcrumbs } from "@/components/seo/Breadcrumbs";

export function TrustPage({
  title,
  kicker,
  path,
  children,
}: {
  title: string;
  kicker: string;
  path: string;
  children: React.ReactNode;
}) {
  return (
    <>
      <SiteHeader />
      <article className="mx-auto max-w-3xl px-6 py-16">
        <Breadcrumbs
          items={[
            { name: "Home", href: "/" },
            { name: title, href: path },
          ]}
        />
        <p className="mt-6 font-mono text-[11px] uppercase tracking-[0.2em] text-ink-3">{kicker}</p>
        <h1 className="mt-4 font-serif text-5xl">{title}</h1>
        <div className="mt-10 space-y-6 leading-relaxed text-ink-2">{children}</div>
      </article>
      <SiteFooter />
    </>
  );
}
