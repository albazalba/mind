"use client";

import Link from "next/link";
import { FormEvent, useCallback, useEffect, useState } from "react";
import { ReauthForm } from "@/components/auth/ReauthForm";
import { PasswordField } from "@/components/auth/PasswordField";
import { api } from "@/lib/api";
import type { AuthSession, User } from "@/lib/types";

export default function SecuritySettingsPage() {
  const [unlocked, setUnlocked] = useState(false);
  const [user, setUser] = useState<User | null>(null);
  const [sessions, setSessions] = useState<AuthSession[]>([]);
  const [current, setCurrent] = useState("");
  const [next, setNext] = useState("");
  const [secret, setSecret] = useState("");
  const [otp, setOtp] = useState("");
  const [codes, setCodes] = useState<string[]>([]);
  const [message, setMessage] = useState("");

  const load = useCallback(async () => {
    const [me, list] = await Promise.all([api.me(), api.sessions()]);
    setUser(me);
    setSessions(list);
  }, []);

  useEffect(() => {
    load().catch(() => undefined);
  }, [load]);

  async function afterUnlock() {
    setUnlocked(true);
    await load();
  }

  async function onPassword(event: FormEvent) {
    event.preventDefault();
    await api.changePassword(current, next);
    setCurrent("");
    setNext("");
    setMessage("Password updated. Other sessions were signed out.");
  }

  return (
    <main className="mx-auto max-w-2xl px-8 py-16">
      <Link href="/app/settings" className="font-mono text-[11px] uppercase tracking-[0.16em] text-ink-3">
        Settings
      </Link>
      <h1 className="mt-3 font-serif text-5xl tracking-tightish">Security</h1>
      {!unlocked ? <ReauthForm onDone={afterUnlock} /> : null}
      {unlocked ? (
        <>
          <form onSubmit={onPassword} className="mt-12 space-y-5 border-t border-rule pt-8">
            <h2 className="font-serif text-2xl">Password</h2>
            <PasswordField label="Current" value={current} onChange={setCurrent} minLength={1} />
            <PasswordField label="New password" value={next} onChange={setNext} showStrength />
            <button type="submit" className="font-mono text-[11px] uppercase tracking-[0.16em] underline underline-offset-4">
              Update password
            </button>
          </form>
          <section className="mt-12 border-t border-rule pt-8">
            <h2 className="font-serif text-2xl">Authenticator</h2>
            <p className="mt-3 text-ink-2">{user?.mfa_enabled ? "An authenticator app is enabled." : "Not enabled."}</p>
            {!user?.mfa_enabled ? (
              <div className="mt-4 space-y-3">
                <button
                  className="font-mono text-[11px] uppercase tracking-[0.16em] underline"
                  onClick={async () => {
                    const started = await api.mfaStart();
                    setSecret(started.secret);
                  }}
                >
                  Add authenticator
                </button>
                {secret ? (
                  <>
                    <p className="break-all font-mono text-xs text-ink-3">{secret}</p>
                    <input
                      value={otp}
                      onChange={(e) => setOtp(e.target.value)}
                      placeholder="Six-digit code"
                      className="w-full border-b border-ink bg-transparent py-2 outline-none"
                    />
                    <button
                      className="font-mono text-[11px] uppercase tracking-[0.16em] underline"
                      onClick={async () => {
                        const result = await api.mfaConfirm(otp);
                        setCodes(result.recovery_codes);
                        setSecret("");
                        await load();
                      }}
                    >
                      Confirm
                    </button>
                  </>
                ) : null}
                {codes.length ? (
                  <ul className="font-mono text-sm">
                    {codes.map((code) => (
                      <li key={code}>{code}</li>
                    ))}
                  </ul>
                ) : null}
              </div>
            ) : (
              <div className="mt-4">
                <input
                  value={otp}
                  onChange={(e) => setOtp(e.target.value)}
                  placeholder="Code to disable"
                  className="w-full border-b border-ink bg-transparent py-2 outline-none"
                />
                <button
                  className="mt-3 font-mono text-[11px] uppercase tracking-[0.16em] underline"
                  onClick={async () => {
                    await api.mfaDisable(otp);
                    await load();
                  }}
                >
                  Remove authenticator
                </button>
              </div>
            )}
          </section>
          <section className="mt-12 border-t border-rule pt-8">
            <h2 className="font-serif text-2xl">Sessions</h2>
            <ul className="mt-6 space-y-5">
              {sessions.map((session) => (
                <li key={session.id} className="border-t border-rule pt-4">
                  <p className="text-sm">
                    {session.current ? "This device" : "Other device"} · {session.ip_hint || "network unknown"}
                  </p>
                  <p className="mt-1 text-xs text-ink-3">{session.user_agent}</p>
                  <p className="mt-1 font-mono text-[10px] uppercase text-ink-4">
                    Last active {session.last_used_at || session.created_at}
                  </p>
                  {!session.current ? (
                    <button
                      className="mt-2 font-mono text-[11px] uppercase tracking-[0.16em] underline"
                      onClick={async () => {
                        await api.revokeSession(session.id);
                        await load();
                      }}
                    >
                      Revoke
                    </button>
                  ) : null}
                </li>
              ))}
            </ul>
            <div className="mt-6 flex flex-wrap gap-5">
              <button onClick={() => api.revokeOtherSessions().then(load)} className="font-mono text-[11px] uppercase tracking-[0.16em] underline">
                Sign out other devices
              </button>
              <button onClick={() => api.revokeAllSessions().then(() => (window.location.href = "/login"))} className="font-mono text-[11px] uppercase tracking-[0.16em] underline">
                Sign out everywhere
              </button>
            </div>
          </section>
          {message ? <p className="mt-8 text-sm text-ink-2">{message}</p> : null}
        </>
      ) : null}
    </main>
  );
}
