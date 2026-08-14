"use client";

import Link from "next/link";
import { useRouter, useSearchParams } from "next/navigation";
import { FormEvent, Suspense, useEffect, useState } from "react";
import { PasswordField } from "@/components/auth/PasswordField";
import { SiteHeader } from "@/components/SiteHeader";
import { api } from "@/lib/api";
import { safeInternalPath } from "@/lib/safeUrl";

function LoginForm() {
  const router = useRouter();
  const params = useSearchParams();
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [otp, setOtp] = useState("");
  const [needOtp, setNeedOtp] = useState(false);
  const [error, setError] = useState("");
  const [busy, setBusy] = useState(false);
  const [providers, setProviders] = useState<string[]>([]);

  useEffect(() => {
    api.authProviders().then((data) => setProviders(data.providers)).catch(() => undefined);
    const err = params.get("error");
    if (err === "oauth-link") {
      setError("Sign in with your password first, then connect this provider from Security.");
    } else if (err === "oauth") {
      setError("That sign-in method could not be completed.");
    }
  }, [params]);

  async function onSubmit(event: FormEvent) {
    event.preventDefault();
    setError("");
    setBusy(true);
    try {
      const result = await api.login(email, password, otp || undefined);
      if ("mfa_required" in result && result.mfa_required) {
        setNeedOtp(true);
        setBusy(false);
        return;
      }
      router.push(safeInternalPath(params.get("next")));
    } catch (err) {
      setError(err instanceof Error ? err.message : "Could not sign in");
      setBusy(false);
    }
  }

  return (
    <>
      <SiteHeader />
      <main className="mx-auto max-w-md page-padding">
        <h1 className="font-serif text-3xl sm:text-4xl">Enter</h1>
        <p className="mt-3 text-ink-3">Your conversations stay on this system. They are not a public record.</p>
        <form onSubmit={onSubmit} className="mt-10 space-y-6">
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
          <PasswordField label="Password" value={password} onChange={setPassword} autoComplete="current-password" minLength={1} />
          {needOtp ? (
            <label className="block">
              <span className="font-mono text-[11px] uppercase tracking-[0.16em] text-ink-3">Authenticator code</span>
              <input
                inputMode="numeric"
                autoComplete="one-time-code"
                value={otp}
                onChange={(e) => setOtp(e.target.value)}
                className="mt-2 w-full border-b border-ink bg-transparent py-3 text-base outline-none"
              />
            </label>
          ) : null}
          {error ? <p className="text-sm text-danger">{error}</p> : null}
          <button
            type="submit"
            disabled={busy}
            className="touch-target border border-ink bg-ink px-6 py-3 font-mono text-[11px] uppercase tracking-[0.18em] text-paper disabled:opacity-50"
          >
            {busy ? "Checking…" : "Continue"}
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
          <Link href="/forgot-password" className="text-ink underline underline-offset-4">
            Forgot password
          </Link>
          {" · "}
          <Link href="/register" className="text-ink underline underline-offset-4">
            Create an account
          </Link>
        </p>
      </main>
    </>
  );
}

export default function LoginPage() {
  return (
    <Suspense>
      <LoginForm />
    </Suspense>
  );
}
