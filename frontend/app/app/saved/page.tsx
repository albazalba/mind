"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import { api } from "@/lib/api";

export default function SavedPage() {
  const [items, setItems] = useState<{ slug: string; name: string; definition: string }[]>([]);
  useEffect(() => {
    api.savedConcepts().then(setItems);
  }, []);

  return (
    <main className="mx-auto max-w-2xl px-8 py-16">
      <p className="font-mono text-[11px] uppercase tracking-[0.18em] text-ink-3">Library</p>
      <h1 className="mt-3 font-serif text-5xl tracking-tightish">Saved concepts</h1>
      <ul className="mt-12 space-y-8">
        {items.map((item) => (
          <li key={item.slug} className="border-t border-rule pt-6">
            <Link href={`/${item.slug}`} className="font-serif text-2xl hover:underline">
              {item.name}
            </Link>
            <p className="mt-2 text-ink-2">{item.definition}</p>
          </li>
        ))}
        {!items.length ? <li className="text-ink-3">Save a concept from the conversation notebook.</li> : null}
      </ul>
    </main>
  );
}
