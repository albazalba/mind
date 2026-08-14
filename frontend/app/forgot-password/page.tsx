"use client";

import Link from "next/link";
import { FormEvent, useState } from "react";
import { SiteHeader } from "@/components/SiteHeader";
import { api } from "@/lib/api";

export default function ForgotPasswordPage() {
  const [email, setEmail] = useState("");
  const [done, setDone] = useState(false);
  const [busy, setBusy] = useState(false);

  async function onSubmit(event: FormEvent) {
    event.preventDefault();
    setBusy(true);
    try {
      await api.forgotPassword(email);
    } finally {
      setDone(true);
      setBusy(false);
    }
  }

  return (
    <>
      <SiteHeader />
      <main className="mx-auto max-w-md page-padding">
        <h1 className="font-serif text-3xl sm:text-4xl">Reset</h1>
        <p className="mt-3 text-ink-3">We will send instructions if an account exists for that email.</p>
        {done ? (
          <p className="mt-10 text-ink-2">If an account exists for this email, we sent instructions.</p>
        ) : (
          <form onSubmit={onSubmit} className="mt-10 space-y-6">
            <label className="block">
              <span className="font-mono text-[11px] uppercase tracking-[0.16em] text-ink-3">Email</span>
              <input
                type="email"
                required
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                className="mt-2 w-full border-b border-ink bg-transparent py-3 text-base outline-none"
              />
            </label>
            <button
              type="submit"
              disabled={busy}
              className="border border-ink bg-ink px-6 py-3 font-mono text-[11px] uppercase tracking-[0.18em] text-paper"
            >
              Send link
            </button>
          </form>
        )}
        <p className="mt-8 text-sm">
          <Link href="/login" className="underline underline-offset-4">
            Back to enter
          </Link>
        </p>
      </main>
    </>
  );
}
