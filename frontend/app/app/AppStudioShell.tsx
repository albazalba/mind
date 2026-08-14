"use client";

import { useRouter } from "next/navigation";
import { useCallback, useEffect, useState } from "react";
import { WorkspaceShell, useSession } from "@/features/workspace/WorkspaceShell";
import { api } from "@/lib/api";
import type { ConversationSummary } from "@/lib/types";

export default function AppStudioShell({ children }: { children: React.ReactNode }) {
  const { ready, user } = useSession();
  const router = useRouter();
  const [conversations, setConversations] = useState<ConversationSummary[]>([]);

  const refresh = useCallback(() => {
    api.conversations().then(setConversations).catch(() => undefined);
  }, []);

  useEffect(() => {
    if (user) refresh();
  }, [user, refresh]);

  async function onNew() {
    const created = await api.createConversation();
    refresh();
    router.push(`/app/c/${created.id}`);
  }

  if (!ready || !user) {
    return <div className="page-padding font-mono text-[11px] uppercase tracking-[0.18em] text-ink-3">Opening the studio…</div>;
  }

  return (
    <WorkspaceShell conversations={conversations} onNew={onNew} user={user}>
      {children}
    </WorkspaceShell>
  );
}
