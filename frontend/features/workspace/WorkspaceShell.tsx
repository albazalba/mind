"use client";

import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import { useEffect, useState } from "react";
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

  async function signOut() {
    setSigningOut(true);
    try {
      await api.logout();
    } finally {
      router.replace("/login");
    }
  }

  return (
    <div className="grid min-h-screen grid-cols-1 lg:grid-cols-[240px_1fr]">
      <aside className="flex flex-col border-r border-rule px-5 py-6 lg:sticky lg:top-0 lg:h-screen lg:overflow-y-auto">
        <div className="flex items-baseline justify-between">
          <Link href="/" className="font-serif text-lg italic">
            MIND
          </Link>
          <button onClick={onNew} className="font-mono text-[10px] uppercase tracking-[0.16em] text-ink-3 hover:text-ink">
            New
          </button>
        </div>
        <nav className="mt-10 space-y-2 font-mono text-[11px] uppercase tracking-[0.14em] text-ink-3">
          {NAV.map((item) => (
            <Link
              key={item.href}
              href={item.href}
              className={`block ${pathname === item.href ? "text-ink" : "hover:text-ink"}`}
            >
              {item.label}
            </Link>
          ))}
        </nav>
        <div className="mt-12 min-h-0 flex-1">
          <p className="font-mono text-[10px] uppercase tracking-[0.16em] text-ink-4">Previous</p>
          <ul className="mt-3 space-y-3">
            {conversations.map((c) => (
              <li key={c.id}>
                <Link href={`/app/c/${c.id}`} className="block text-sm leading-snug text-ink-2 hover:text-ink">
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
              className={pathname.startsWith("/app/settings/profile") ? "text-ink" : "text-ink-3 hover:text-ink"}
            >
              Profile
            </Link>
            <Link
              href="/app/settings"
              className={
                pathname === "/app/settings" ||
                pathname.startsWith("/app/settings/security") ||
                pathname.startsWith("/app/settings/privacy")
                  ? "text-ink"
                  : "text-ink-3 hover:text-ink"
              }
            >
              Settings
            </Link>
            <button
              type="button"
              onClick={signOut}
              disabled={signingOut}
              className="text-ink-3 hover:text-ink disabled:opacity-50"
            >
              {signingOut ? "Signing out…" : "Sign out"}
            </button>
          </div>
          <AiStatus />
        </div>
      </aside>
      <div className="min-w-0">{children}</div>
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
