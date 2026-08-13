"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import { useState } from "react";
import { ReauthForm } from "@/components/auth/ReauthForm";
import { api } from "@/lib/api";

export default function PrivacySettingsPage() {
  const router = useRouter();
  const [unlocked, setUnlocked] = useState(false);
  const [password, setPassword] = useState("");
  const [confirm, setConfirm] = useState("");

  async function exportData() {
    const data = await api.exportData();
    const blob = new Blob([JSON.stringify(data, null, 2)], { type: "application/json" });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = "mind-export.json";
    a.click();
    URL.revokeObjectURL(url);
  }

  async function remove() {
    if (confirm !== "DELETE") return;
    await api.deleteAccount(password, "DELETE");
    router.replace("/");
  }

  return (
    <main className="mx-auto max-w-2xl px-8 py-16">
      <Link href="/app/settings" className="font-mono text-[11px] uppercase tracking-[0.16em] text-ink-3">
        Settings
      </Link>
      <h1 className="mt-3 font-serif text-5xl tracking-tightish">Privacy</h1>
      <p className="mt-5 text-ink-2">
        Conversations are treated as sensitive. Export and deletion happen on the server after you confirm it is you.
        Deleted psychological conversations are not kept as a hidden archive.
      </p>
      {!unlocked ? <ReauthForm onDone={() => setUnlocked(true)} /> : null}
      {unlocked ? (
        <>
          <section className="mt-12 border-t border-rule pt-8">
            <h2 className="font-serif text-2xl">Export</h2>
            <button onClick={exportData} className="mt-5 font-mono text-[11px] uppercase tracking-[0.16em] underline underline-offset-4">
              Download my data
            </button>
          </section>
          <section className="mt-10 border-t border-rule pt-8">
            <h2 className="font-serif text-2xl">Delete account</h2>
            <p className="mt-3 text-ink-2">Removes stored conversations and personal memory. Type DELETE to confirm.</p>
            <input
              type="password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              placeholder="Password"
              className="mt-5 w-full border-b border-ink bg-transparent py-2 outline-none"
            />
            <input
              value={confirm}
              onChange={(e) => setConfirm(e.target.value)}
              placeholder="DELETE"
              className="mt-4 w-full border-b border-ink bg-transparent py-2 outline-none"
            />
            <button onClick={remove} className="mt-6 font-mono text-[11px] uppercase tracking-[0.16em] text-danger underline underline-offset-4">
              Delete my data
            </button>
          </section>
        </>
      ) : null}
    </main>
  );
}
