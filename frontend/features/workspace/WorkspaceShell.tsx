"use client";

import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import { useEffect, useState } from "react";
import { MobileDrawer } from "@/components/layout/MobileDrawer";
import { api } from "@/lib/api";
import type { ConversationSummary, User } from "@/lib/types";

function AiStatus() {
  const [label, setLabel] = useState("Checking model…");
  useEffect(() => {
    api
      .health()
      .then((health) => {
        if (!health.llm) {
          setLabel("Offline composer");
          return;
        }
        const provider = health.llm_provider || "model";
        setLabel(`${provider} · live`);
      })
      .catch(() => setLabel("API offline"));
  }, []);
  return <p className="mt-6 font-mono text-[10px] uppercase tracking-[0.16em] text-ink-4">{label}</p>;
}

const NAV = [
  { href: "/app", label: "Explore" },
  { href: "/app/explain", label: "Explain My Brain" },
  { href: "/app/thoughts", label: "Thought Explorer" },
  { href: "/app/experiments", label: "Experiments" },
  { href: "/app/insights", label: "Insights" },
  { href: "/app/research", label: "Research" },
  { href: "/app/saved", label: "Saved" },
];

function SidebarContent({
  pathname,
  conversations,
  onNew,
  user,
  signingOut,
  signOut,
  onNavigate,
}: {
  pathname: string;
  conversations: ConversationSummary[];
  onNew: () => void;
  user: User;
  signingOut: boolean;
  signOut: () => void;
  onNavigate?: () => void;
}) {
  return (
    <>
      <div className="flex items-baseline justify-between">
        <Link href="/" className="font-serif text-lg italic" onClick={onNavigate}>
          MIND
        </Link>
        <button
          type="button"
          onClick={() => {
            onNew();
            onNavigate?.();
          }}
          className="touch-target font-mono text-[10px] uppercase tracking-[0.16em] text-ink-3 hover:text-ink"
        >
          New
        </button>
      </div>
      <nav className="mt-8 space-y-1 font-mono text-[11px] uppercase tracking-[0.14em] text-ink-3 lg:mt-10 lg:space-y-2">
        {NAV.map((item) => (
          <Link
            key={item.href}
            href={item.href}
            onClick={onNavigate}
            className={`touch-target block rounded-sm px-1 py-1.5 ${pathname === item.href ? "text-ink" : "hover:text-ink"}`}
          >
            {item.label}
          </Link>
        ))}
      </nav>
      <div className="mt-10 min-h-0 flex-1 lg:mt-12">
        <p className="font-mono text-[10px] uppercase tracking-[0.16em] text-ink-4">Previous</p>
        <ul className="mt-3 space-y-3">
          {conversations.map((c) => (
            <li key={c.id}>
              <Link
                href={`/app/c/${c.id}`}
                onClick={onNavigate}
                className="block py-0.5 text-sm leading-snug text-ink-2 hover:text-ink"
              >
                {c.title}
              </Link>
            </li>
          ))}
          {!conversations.length ? <li className="text-sm text-ink-4">No explorations yet.</li> : null}
        </ul>
      </div>
      <div className="mt-8 border-t border-rule pt-5">
        <p className="truncate text-sm text-ink-2" title={user.email}>
          {user.display_name || user.email}
        </p>
        <p className="mt-1 truncate font-mono text-[10px] uppercase tracking-[0.12em] text-ink-4">{user.email}</p>
        <div className="mt-4 flex flex-wrap gap-x-4 gap-y-2 font-mono text-[11px] uppercase tracking-[0.14em]">
          <Link
            href="/app/settings/profile"
            onClick={onNavigate}
            className={`touch-target ${pathname.startsWith("/app/settings/profile") ? "text-ink" : "text-ink-3 hover:text-ink"}`}
          >
            Profile
          </Link>
          <Link
            href="/app/settings"
            onClick={onNavigate}
            className={`touch-target ${
              pathname === "/app/settings" ||
              pathname.startsWith("/app/settings/security") ||
              pathname.startsWith("/app/settings/privacy")
                ? "text-ink"
                : "text-ink-3 hover:text-ink"
            }`}
          >
            Settings
          </Link>
          <button
            type="button"
            onClick={signOut}
            disabled={signingOut}
            className="touch-target text-ink-3 hover:text-ink disabled:opacity-50"
          >
            {signingOut ? "Signing out…" : "Sign out"}
          </button>
        </div>
        <AiStatus />
      </div>
    </>
  );
}

export function WorkspaceShell({
  children,
  conversations,
  onNew,
  user,
}: {
  children: React.ReactNode;
  conversations: ConversationSummary[];
  onNew: () => void;
  user: User;
}) {
  const pathname = usePathname();
  const router = useRouter();
  const [signingOut, setSigningOut] = useState(false);
  const [navOpen, setNavOpen] = useState(false);

  async function signOut() {
    setSigningOut(true);
    try {
      await api.logout();
    } finally {
      router.replace("/login");
    }
  }

  const sidebarProps = {
    pathname,
    conversations,
    onNew,
    user,
    signingOut,
    signOut,
  };

  return (
    <div className="flex h-[100dvh] max-h-[100dvh] min-h-0 flex-col overflow-hidden lg:h-auto lg:max-h-none lg:min-h-screen lg:overflow-visible lg:grid lg:grid-cols-[min(100%,280px)_1fr]">
      <header
        className="sticky top-0 z-30 flex items-center justify-between border-b border-rule bg-paper/95 px-4 py-3 backdrop-blur-sm lg:hidden"
        style={{ paddingTop: "max(0.75rem, env(safe-area-inset-top))" }}
      >
        <Link href="/app" className="font-serif text-lg italic">
          MIND
        </Link>
        <div className="flex items-center gap-1">
          <button
            type="button"
            onClick={onNew}
            className="touch-target font-mono text-[10px] uppercase tracking-[0.16em] text-ink-3"
          >
            New
          </button>
          <button
            type="button"
            aria-expanded={navOpen}
            aria-controls="studio-mobile-nav"
            onClick={() => setNavOpen(true)}
            className="touch-target font-mono text-[10px] uppercase tracking-[0.16em] text-ink-3"
          >
            Menu
          </button>
        </div>
      </header>

      <aside className="hidden flex-col border-r border-rule px-5 py-6 lg:sticky lg:top-0 lg:flex lg:h-screen lg:overflow-y-auto">
        <SidebarContent {...sidebarProps} />
      </aside>

      <MobileDrawer open={navOpen} onClose={() => setNavOpen(false)} title="Studio">
        <div id="studio-mobile-nav">
          <SidebarContent {...sidebarProps} onNavigate={() => setNavOpen(false)} />
        </div>
      </MobileDrawer>

      <div className="flex min-h-0 min-w-0 flex-1 flex-col">{children}</div>
    </div>
  );
}

export function useSession() {
  const router = useRouter();
  const [user, setUser] = useState<User | null>(null);
  const [ready, setReady] = useState(false);

  useEffect(() => {
    api
      .me()
      .then(setUser)
      .catch(() => router.replace("/login"))
      .finally(() => setReady(true));
  }, [router]);

  return { user, ready };
}
