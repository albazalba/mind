"use client";

import { SidebarPanel } from "./SidebarPanel";
import type { Sidebar } from "@/lib/types";

export function RightRail({ sidebar }: { sidebar?: Sidebar | null }) {
  return (
    <aside className="hidden border-l border-rule px-4 py-8 xl:sticky xl:top-0 xl:block xl:max-h-screen xl:self-start xl:overflow-y-auto xl:px-6 xl:py-10">
      {!sidebar ? (
        <>
          <p className="font-mono text-[11px] uppercase tracking-[0.16em] text-ink-4">Notebook</p>
          <p className="mt-4 text-sm leading-relaxed text-ink-3">
            Concepts, mechanisms and verified sources will appear here as the conversation develops.
          </p>
        </>
      ) : (
        <SidebarPanel sidebar={sidebar} />
      )}
    </aside>
  );
}
