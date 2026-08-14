import Link from "next/link";

export function SiteHeader({ compact = false }: { compact?: boolean }) {
  return (
    <header className="border-b border-rule">
      <div className={`mx-auto flex max-w-6xl items-baseline justify-between px-6 ${compact ? "py-4" : "py-6"}`}>
        <Link href="/" className="font-serif text-xl italic tracking-tight">
          MIND
        </Link>
        <nav className="flex gap-7 font-mono text-[11px] uppercase tracking-[0.18em] text-ink-2">
          <Link href="/neuroscience" className="hover:text-ink">
            Neuroscience
          </Link>
          <Link href="/psychology" className="hover:text-ink">
            Psychology
          </Link>
          <Link href="/brain-and-behavior" className="hover:text-ink">
            Behavior
          </Link>
          <Link href="/research" className="hover:text-ink">
            Research
          </Link>
          <Link href="/login" className="hover:text-ink">
            Enter
          </Link>
        </nav>
      </div>
    </header>
  );
}
