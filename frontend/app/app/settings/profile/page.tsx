"use client";

import Link from "next/link";
import { FormEvent, useEffect, useState } from "react";
import { api } from "@/lib/api";

export default function ProfileSettingsPage() {
  const [email, setEmail] = useState("");
  const [name, setName] = useState("");
  const [verified, setVerified] = useState(false);
  const [password, setPassword] = useState("");
  const [nextEmail, setNextEmail] = useState("");
  const [message, setMessage] = useState("");

  useEffect(() => {
    api.me().then((user) => {
      setEmail(user.email);
      setName(user.display_name);
      setVerified(Boolean(user.email_verified));
    });
  }, []);

  async function onEmail(event: FormEvent) {
    event.preventDefault();
    setMessage("");
    await api.reauthenticate(password);
    const result = await api.changeEmail(password, nextEmail);
    setMessage(("message" in result && result.message) || "Check the new inbox to confirm.");
  }

  return (
    <main className="mx-auto max-w-2xl px-8 py-16">
      <Link href="/app/settings" className="font-mono text-[11px] uppercase tracking-[0.16em] text-ink-3">
        Settings
      </Link>
      <h1 className="mt-3 font-serif text-5xl tracking-tightish">Profile</h1>
      <p className="mt-6 text-ink-2">
        {name || "Unnamed"} · {email} · {verified ? "Email verified" : "Email not verified"}
      </p>
      {!verified ? (
        <button onClick={() => api.resendVerification()} className="mt-4 font-mono text-[11px] uppercase tracking-[0.16em] underline">
          Resend verification
        </button>
      ) : null}
      <form onSubmit={onEmail} className="mt-12 space-y-5 border-t border-rule pt-8">
        <h2 className="font-serif text-2xl">Change email</h2>
        <p className="text-sm text-ink-3">The new address must be confirmed before it becomes your sign-in.</p>
        <input
          type="email"
          required
          value={nextEmail}
          onChange={(e) => setNextEmail(e.target.value)}
          placeholder="New email"
          className="w-full border-b border-ink bg-transparent py-2 outline-none"
        />
        <input
          type="password"
          required
          value={password}
          onChange={(e) => setPassword(e.target.value)}
          placeholder="Current password"
          className="w-full border-b border-ink bg-transparent py-2 outline-none"
        />
        <button type="submit" className="font-mono text-[11px] uppercase tracking-[0.16em] underline underline-offset-4">
          Send confirmation
        </button>
        {message ? <p className="text-sm text-ink-2">{message}</p> : null}
      </form>
    </main>
  );
}
