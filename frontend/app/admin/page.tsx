"use client";

import { useEffect, useState } from "react";
import { SiteHeader } from "@/components/SiteHeader";
import { api, type AdminOverview } from "@/lib/api";

export default function AdminPage() {
  const [data, setData] = useState<AdminOverview | null>(null);
  const [error, setError] = useState("");

  useEffect(() => {
    api
      .me()
      .then((user) => {
        if (user.role !== "admin") {
          setError("Admin only");
          return;
        }
        return api.admin().then(setData);
      })
      .catch((err) => setError(err instanceof Error ? err.message : "Forbidden"));
  }, []);

  return (
    <>
      <SiteHeader compact />
      <main className="mx-auto max-w-5xl px-6 py-14">
        <p className="font-mono text-[11px] uppercase tracking-[0.18em] text-ink-3">Internal</p>
        <h1 className="mt-3 font-serif text-4xl">Research desk</h1>
        {error ? <p className="mt-8 text-danger">{error}</p> : null}
        {data ? (
          <>
            <dl className="mt-10 grid grid-cols-2 gap-6 border-t border-rule py-8 md:grid-cols-6">
              {Object.entries(data.counts).map(([k, v]) => (
                <div key={k}>
                  <dt className="font-mono text-[10px] uppercase tracking-[0.14em] text-ink-3">{k}</dt>
                  <dd className="mt-2 font-serif text-3xl">{v}</dd>
                </div>
              ))}
            </dl>
            <section className="mt-6">
              <h2 className="font-serif text-2xl">Imported papers</h2>
              <ul className="mt-4">
                {data.papers.map((p) => (
                  <li key={String(p.id)} className="border-t border-rule py-3 text-sm">
                    <span className="font-mono text-[10px] uppercase text-ink-4">{String(p.review_status)}</span>
                    <span className="ml-3">{String(p.title)}</span>
                  </li>
                ))}
              </ul>
            </section>
            <section className="mt-10">
              <h2 className="font-serif text-2xl">Safety events</h2>
              <ul className="mt-4">
                {data.safety.map((s, i) => (
                  <li key={i} className="border-t border-rule py-3 font-mono text-[12px]">
                    {String(s.level)} · {JSON.stringify(s.categories)} · {String(s.action)}
                  </li>
                ))}
                {!data.safety.length ? <li className="text-ink-3">None recorded.</li> : null}
              </ul>
            </section>
          </>
        ) : null}
      </main>
    </>
  );
}
