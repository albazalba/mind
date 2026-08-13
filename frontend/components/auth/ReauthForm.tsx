"use client";

import { FormEvent, useState } from "react";
import { api } from "@/lib/api";

export function ReauthForm({ onDone }: { onDone: () => void }) {
  const [password, setPassword] = useState("");
  const [otp, setOtp] = useState("");
  const [error, setError] = useState("");
  const [busy, setBusy] = useState(false);

  async function onSubmit(event: FormEvent) {
    event.preventDefault();
    setBusy(true);
    setError("");
    try {
      await api.reauthenticate(password, otp || undefined);
      onDone();
    } catch (err) {
      setError(err instanceof Error ? err.message : "Could not confirm");
    } finally {
      setBusy(false);
    }
  }

  return (
    <form onSubmit={onSubmit} className="mt-6 max-w-md space-y-5">
      <p className="text-sm text-ink-3">Confirm it is you before changing security settings.</p>
      <label className="block">
        <span className="font-mono text-[11px] uppercase tracking-[0.16em] text-ink-3">Password</span>
        <input
          type="password"
          required
          value={password}
          onChange={(e) => setPassword(e.target.value)}
          className="mt-2 w-full border-b border-ink bg-transparent py-2 outline-none"
        />
      </label>
      <label className="block">
        <span className="font-mono text-[11px] uppercase tracking-[0.16em] text-ink-3">Authenticator (if enabled)</span>
        <input
          value={otp}
          onChange={(e) => setOtp(e.target.value)}
          className="mt-2 w-full border-b border-rule bg-transparent py-2 outline-none"
        />
      </label>
      {error ? <p className="text-sm text-danger">{error}</p> : null}
      <button type="submit" disabled={busy} className="font-mono text-[11px] uppercase tracking-[0.16em] underline underline-offset-4">
        Confirm
      </button>
    </form>
  );
}
