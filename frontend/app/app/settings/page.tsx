"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import { api } from "@/lib/api";

export default function SettingsPage() {
  const router = useRouter();
  const [ai, setAi] = useState("Checking…");
  const [user, setUser] = useState<string>("");

  useEffect(() => {
    api
      .health()
      .then((health) => {
        if (!health.llm) {
          setAi("Offline composer");
          return;
        }
        setAi(`${health.llm_provider} · ${health.llm_model}`);
      })
      .catch(() => setAi("API offline"));
    api.me().then((me) => setUser(me.email)).catch(() => undefined);
  }, []);

  return (
    <main className="mx-auto max-w-2xl px-8 py-16">
      <p className="font-mono text-[11px] uppercase tracking-[0.18em] text-ink-3">Account</p>
      <h1 className="mt-3 font-serif text-5xl tracking-tightish">Settings</h1>
      <p className="mt-4 text-ink-3">{user}</p>
      <nav className="mt-12 space-y-6 border-t border-rule pt-8">
        <Link href="/app/settings/profile" className="block">
          <h2 className="font-serif text-2xl">Profile</h2>
          <p className="mt-2 text-ink-2">Name and email.</p>
        </Link>
        <Link href="/app/settings/security" className="block border-t border-rule pt-6">
          <h2 className="font-serif text-2xl">Security</h2>
          <p className="mt-2 text-ink-2">Password, sessions, authenticator.</p>
        </Link>
        <Link href="/app/settings/privacy" className="block border-t border-rule pt-6">
          <h2 className="font-serif text-2xl">Privacy</h2>
          <p className="mt-2 text-ink-2">Export or delete your conversations.</p>
        </Link>
      </nav>
      <section className="mt-10 border-t border-rule pt-8">
        <h2 className="font-serif text-2xl">Analysis model</h2>
        <p className="mt-3 text-ink-2">{ai}</p>
      </section>
      <section className="mt-10 border-t border-rule pt-8">
        <button
          onClick={async () => {
            await api.logout();
            router.replace("/");
          }}
          className="font-mono text-[11px] uppercase tracking-[0.16em] underline underline-offset-4"
        >
          Sign out
        </button>
      </section>
    </main>
  );
}
