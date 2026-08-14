import Link from "next/link";

export function SiteFooter() {
  return (
    <footer className="mt-16 border-t border-rule sm:mt-24">
      <div
        className="mx-auto flex max-w-6xl flex-col gap-6 px-4 py-10 text-sm text-ink-3 sm:px-6 md:flex-row md:justify-between"
        style={{ paddingBottom: "max(2.5rem, env(safe-area-inset-bottom))" }}
      >
        <p className="max-w-xl">
          MIND is an educational system. It is not a licensed clinician, not a diagnostic instrument, and not a crisis service.
          If you are in danger, contact local emergency services. International Association for Suicide Prevention:{" "}
          <a className="underline underline-offset-4" href="https://www.iasp.info/suicidalthoughts/">
            iasp.info
          </a>
        </p>
        <div className="flex flex-wrap gap-6 font-mono text-[11px] uppercase tracking-[0.16em]">
          <Link href="/about">About</Link>
          <Link href="/methodology">Methodology</Link>
          <Link href="/disclaimer">Disclaimer</Link>
          <Link href="/privacy">Privacy</Link>
          <Link href="/terms">Terms</Link>
          <Link href="/contact">Contact</Link>
        </div>
      </div>
    </footer>
  );
}
