"use client";

import Link from "next/link";
import { useRouter, useSearchParams } from "next/navigation";
import { FormEvent, Suspense, useState } from "react";
import { PasswordField } from "@/components/auth/PasswordField";
import { SiteHeader } from "@/components/SiteHeader";
import { api } from "@/lib/api";

function ResetForm() {
  const router = useRouter();
  const params = useSearchParams();
  const token = params.get("token") || "";
  const [password, setPassword] = useState("");
  const [confirm, setConfirm] = useState("");
  const [error, setError] = useState("");
  const [busy, setBusy] = useState(false);

  async function onSubmit(event: FormEvent) {
    event.preventDefault();
    if (password !== confirm) {
      setError("Passwords do not match.");
      return;
    }
    setBusy(true);
    setError("");
    try {
      await api.resetPassword(token, password);
      router.push("/app");
    } catch (err) {
      setError(err instanceof Error ? err.message : "This link is no longer valid.");
      setBusy(false);
    }
  }

  return (
    <>
      <SiteHeader />
      <main className="mx-auto max-w-md page-padding">
        <h1 className="font-serif text-3xl sm:text-4xl">New password</h1>
        <form onSubmit={onSubmit} className="mt-10 space-y-6">
          <PasswordField label="New password" value={password} onChange={setPassword} autoComplete="new-password" showStrength />
          <PasswordField label="Confirm" value={confirm} onChange={setConfirm} autoComplete="new-password" />
          {error ? <p className="text-sm text-danger">{error}</p> : null}
          <button
            type="submit"
            disabled={busy || !token}
            className="touch-target border border-ink bg-ink px-6 py-3 font-mono text-[11px] uppercase tracking-[0.18em] text-paper"
          >
            Save and enter
          </button>
        </form>
        <p className="mt-8 text-sm">
          <Link href="/login" className="underline underline-offset-4">
            Back to enter
          </Link>
        </p>
      </main>
    </>
  );
}

export default function ResetPasswordPage() {
  return (
    <Suspense>
      <ResetForm />
    </Suspense>
  );
}
