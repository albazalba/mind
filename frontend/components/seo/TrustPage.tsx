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
      <article className="mx-auto max-w-3xl page-padding">
        <Breadcrumbs
          items={[
            { name: "Home", href: "/" },
            { name: title, href: path },
          ]}
        />
        <p className="mt-4 font-mono text-[11px] uppercase tracking-[0.2em] text-ink-3 sm:mt-6">{kicker}</p>
        <h1 className="heading-display mt-4">{title}</h1>
        <div className="mt-8 space-y-6 leading-relaxed text-ink-2 sm:mt-10">{children}</div>
      </article>
      <SiteFooter />
    </>
  );
}
