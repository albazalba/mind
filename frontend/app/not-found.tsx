import Link from "next/link";
import { SiteHeader } from "@/components/SiteHeader";

export default function NotFound() {
  return (
    <>
      <SiteHeader />
      <main className="mx-auto max-w-xl px-6 py-24">
        <h1 className="font-serif text-4xl">This page is not in the atlas.</h1>
        <p className="mt-4 text-ink-2">The concept may live under another name, or it has not been written yet.</p>
        <Link href="/research" className="mt-8 inline-block font-mono text-[11px] uppercase tracking-[0.16em] underline underline-offset-4">
          Search the research
        </Link>
      </main>
    </>
  );
}
