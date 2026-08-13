"use client";

import { useParams } from "next/navigation";
import { ConversationView } from "@/features/workspace/ConversationView";

export default function ConversationPage() {
  const params = useParams<{ id: string }>();
  return <ConversationView conversationId={params.id} />;
}
