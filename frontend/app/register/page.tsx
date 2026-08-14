"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import { FormEvent, useEffect, useState } from "react";
import { PasswordField } from "@/components/auth/PasswordField";
import { SiteHeader } from "@/components/SiteHeader";
import { api } from "@/lib/api";

export default function RegisterPage() {
  const router = useRouter();
  const [displayName, setDisplayName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [confirm, setConfirm] = useState("");
  const [error, setError] = useState("");
  const [busy, setBusy] = useState(false);
  const [providers, setProviders] = useState<string[]>([]);

  useEffect(() => {
    api.authProviders().then((data) => setProviders(data.providers)).catch(() => undefined);
  }, []);

  async function onSubmit(event: FormEvent) {
    event.preventDefault();
    setError("");
    if (password !== confirm) {
      setError("Passwords do not match.");
      return;
    }
    setBusy(true);
    try {
      await api.register(email, password, displayName, confirm);
      router.push("/app");
    } catch (err) {
      setError(err instanceof Error ? err.message : "Could not create account");
      setBusy(false);
    }
  }

  return (
    <>
      <SiteHeader />
      <main className="mx-auto max-w-md page-padding">
        <h1 className="font-serif text-3xl sm:text-4xl">Begin</h1>
        <p className="mt-3 text-ink-3">
          Educational use only. Not a substitute for a licensed professional. Do not use this product in a crisis.
        </p>
        <form onSubmit={onSubmit} className="mt-10 space-y-6">
          <label className="block">
            <span className="font-mono text-[11px] uppercase tracking-[0.16em] text-ink-3">How you would like to be addressed</span>
            <input
              value={displayName}
              autoComplete="nickname"
              onChange={(e) => setDisplayName(e.target.value)}
              className="mt-2 w-full border-b border-ink bg-transparent py-3 text-base outline-none"
            />
          </label>
          <label className="block">
            <span className="font-mono text-[11px] uppercase tracking-[0.16em] text-ink-3">Email</span>
            <input
              type="email"
              required
              autoComplete="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              className="mt-2 w-full border-b border-ink bg-transparent py-3 text-base outline-none"
            />
          </label>
          <PasswordField label="Password (12+)" value={password} onChange={setPassword} autoComplete="new-password" showStrength />
          <PasswordField label="Confirm password" value={confirm} onChange={setConfirm} autoComplete="new-password" />
          {error ? <p className="text-sm text-danger">{error}</p> : null}
          <button
            type="submit"
            disabled={busy}
            className="border border-ink bg-ink px-6 py-3 font-mono text-[11px] uppercase tracking-[0.18em] text-paper disabled:opacity-50"
          >
            {busy ? "Creating…" : "Explore your mind"}
          </button>
        </form>
        {providers.includes("google") ? (
          <button
            type="button"
            onClick={() => {
              window.location.assign("/api/auth/oauth/google/start");
            }}
            className="mt-6 font-mono text-[11px] uppercase tracking-[0.16em] underline underline-offset-4"
          >
            Continue with Google
          </button>
        ) : null}
        <p className="mt-8 text-sm text-ink-3">
          Already here?{" "}
          <Link href="/login" className="text-ink underline underline-offset-4">
            Enter
          </Link>
        </p>
      </main>
    </>
  );
}
