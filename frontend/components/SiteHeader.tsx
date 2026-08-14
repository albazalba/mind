"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useState } from "react";
import { MobileDrawer } from "@/components/layout/MobileDrawer";

const PUBLIC_LINKS = [
  { href: "/neuroscience", label: "Neuroscience" },
  { href: "/psychology", label: "Psychology" },
  { href: "/brain-and-behavior", label: "Brain & behavior" },
  { href: "/research", label: "Research" },
  { href: "/about", label: "About" },
  { href: "/methodology", label: "Methodology" },
  { href: "/login", label: "Enter" },
];

export function SiteHeader({ compact = false }: { compact?: boolean }) {
  const pathname = usePathname();
  const [open, setOpen] = useState(false);

  return (
    <>
      <header className="sticky top-0 z-40 border-b border-rule bg-paper/95 backdrop-blur-sm supports-[backdrop-filter]:bg-paper/90">
        <div
          className={`mx-auto flex max-w-6xl items-center justify-between px-4 sm:px-6 ${compact ? "py-3" : "py-4 md:py-6"}`}
          style={{ paddingTop: `max(${compact ? "0.75rem" : "1rem"}, env(safe-area-inset-top))` }}
        >
          <Link href="/" className="font-serif text-lg italic tracking-tight md:text-xl">
            MIND
          </Link>

          <nav className="hidden items-center gap-6 font-mono text-[11px] uppercase tracking-[0.18em] text-ink-2 lg:flex lg:gap-7">
            {PUBLIC_LINKS.slice(0, 5).map((item) => (
              <Link key={item.href} href={item.href} className="hover:text-ink">
                {item.label}
              </Link>
            ))}
            <Link href="/login" className="hover:text-ink">
              Enter
            </Link>
          </nav>

          <button
            type="button"
            className="touch-target font-mono text-[11px] uppercase tracking-[0.16em] text-ink-2 lg:hidden"
            aria-expanded={open}
            aria-controls="public-mobile-nav"
            onClick={() => setOpen(true)}
          >
            Menu
          </button>
        </div>
      </header>

      <MobileDrawer open={open} onClose={() => setOpen(false)} title="Explore">
        <nav id="public-mobile-nav" className="space-y-1 font-mono text-[12px] uppercase tracking-[0.14em]">
          {PUBLIC_LINKS.map((item) => (
            <Link
              key={item.href}
              href={item.href}
              onClick={() => setOpen(false)}
              className={`touch-target block rounded-sm px-2 py-2 ${
                pathname === item.href || pathname.startsWith(`${item.href}/`) ? "text-ink" : "text-ink-3"
              }`}
            >
              {item.label}
            </Link>
          ))}
        </nav>
      </MobileDrawer>
    </>
  );
}
