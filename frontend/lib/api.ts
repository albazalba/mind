import type {
  AuthSession,
  BrainChain,
  Concept,
  ConversationSummary,
  Experiment,
  Insight,
  Message,
  StructuredReply,
  User,
} from "./types";

const JSON_HEADERS = { "Content-Type": "application/json" };

async function request<T>(path: string, init?: RequestInit): Promise<T> {
  const response = await fetch(path, {
    ...init,
    credentials: "include",
    headers: { ...JSON_HEADERS, ...(init?.headers || {}) },
  });
  if (!response.ok) {
    let detail = response.statusText;
    try {
      const body = await response.json();
      detail = body.detail || JSON.stringify(body);
    } catch {
      /* ignore */
    }
    throw new Error(typeof detail === "string" ? detail : "Request failed");
  }
  return response.json() as Promise<T>;
}

export const api = {
  health: () =>
    request<{ ok: boolean; llm: boolean; llm_provider?: string | null; llm_model?: string | null }>("/api/health"),
  me: () => request<User>("/api/auth/me"),
  register: (email: string, password: string, display_name: string, confirm_password?: string) =>
    request<{ ok: boolean; user?: User }>("/api/auth/register", {
      method: "POST",
      body: JSON.stringify({ email, password, display_name, confirm_password }),
    }),
  login: (email: string, password: string, otp?: string) =>
    request<User | { mfa_required: true; mfa_token: string }>("/api/auth/login", {
      method: "POST",
      body: JSON.stringify({ email, password, otp }),
    }),
  logout: () => request("/api/auth/logout", { method: "POST" }),
  authProviders: () => request<{ providers: string[] }>("/api/auth/providers"),
  forgotPassword: (email: string) =>
    request("/api/auth/forgot-password", { method: "POST", body: JSON.stringify({ email }) }),
  resetPassword: (token: string, password: string) =>
    request("/api/auth/reset-password", { method: "POST", body: JSON.stringify({ token, password }) }),
  verifyEmail: (token: string) =>
    request<User>("/api/auth/verify-email", { method: "POST", body: JSON.stringify({ token }) }),
  confirmEmailChange: (token: string) =>
    request<User>("/api/auth/confirm-email-change", { method: "POST", body: JSON.stringify({ token }) }),
  resendVerification: () => request("/api/auth/resend-verification", { method: "POST" }),
  reauthenticate: (password: string, otp?: string) =>
    request("/api/auth/reauthenticate", { method: "POST", body: JSON.stringify({ password, otp }) }),
  changePassword: (current_password: string, new_password: string) =>
    request("/api/auth/change-password", {
      method: "POST",
      body: JSON.stringify({ current_password, new_password }),
    }),
  changeEmail: (password: string, new_email: string) =>
    request<{ ok: boolean; message?: string }>("/api/auth/change-email", {
      method: "POST",
      body: JSON.stringify({ password, new_email }),
    }),
  sessions: () => request<AuthSession[]>("/api/auth/sessions"),
  revokeSession: (id: string) => request(`/api/auth/sessions/${id}/revoke`, { method: "POST" }),
  revokeOtherSessions: () => request("/api/auth/sessions/revoke-others", { method: "POST" }),
  revokeAllSessions: () => request("/api/auth/sessions/revoke-all", { method: "POST" }),
  mfaStart: () => request<{ otpauth_url: string; secret: string }>("/api/auth/mfa/start", { method: "POST" }),
  mfaConfirm: (code: string) =>
    request<{ recovery_codes: string[] }>("/api/auth/mfa/confirm", { method: "POST", body: JSON.stringify({ code }) }),
  mfaDisable: (code: string) =>
    request("/api/auth/mfa/disable", { method: "POST", body: JSON.stringify({ code }) }),
  conversations: () => request<ConversationSummary[]>("/api/conversations"),
  createConversation: (title = "New exploration") =>
    request<{ id: string; title: string }>("/api/conversations", {
      method: "POST",
      body: JSON.stringify({ title }),
    }),
  conversation: (id: string) =>
    request<{ id: string; title: string; messages: Message[] }>(`/api/conversations/${id}`),
  deleteConversation: (id: string) =>
    request(`/api/conversations/${id}`, { method: "DELETE" }),
  sendMessage: (id: string, content: string) =>
    request<Message>(`/api/conversations/${id}/messages`, {
      method: "POST",
      body: JSON.stringify({ content }),
    }),
  sendMessageStream: async (
    id: string,
    content: string,
    handlers: {
      onStatus?: (label: string, stage: string) => void;
      onDelta?: (text: string) => void;
      onDone?: (message: Message, title?: string) => void;
      onError?: (detail: string) => void;
    },
  ) => {
    const response = await fetch(`/api/conversations/${id}/messages/stream`, {
      method: "POST",
      credentials: "include",
      headers: { ...JSON_HEADERS, Accept: "text/event-stream" },
      body: JSON.stringify({ content }),
      cache: "no-store",
    });
    if (!response.ok) {
      let detail = response.statusText;
      try {
        const body = await response.json();
        detail = body.detail || JSON.stringify(body);
      } catch {
        /* ignore */
      }
      throw new Error(typeof detail === "string" ? detail : "Request failed");
    }
    if (!response.body) {
      throw new Error("Streaming is not available.");
    }
    const reader = response.body.getReader();
    const decoder = new TextDecoder();
    let buffer = "";
    const paint = () => new Promise<void>((resolve) => {
      if (typeof requestAnimationFrame === "function") {
        requestAnimationFrame(() => resolve());
      } else {
        setTimeout(resolve, 16);
      }
    });
    while (true) {
      const { done, value } = await reader.read();
      if (done) break;
      buffer += decoder.decode(value, { stream: true });
      const parts = buffer.split("\n\n");
      buffer = parts.pop() || "";
      for (const part of parts) {
        const line = part
          .split("\n")
          .map((row) => row.trim())
          .find((row) => row.startsWith("data:"));
        if (!line) continue;
        let event: {
          type: string;
          label?: string;
          stage?: string;
          text?: string;
          detail?: string;
          message?: Message;
          title?: string;
        };
        try {
          event = JSON.parse(line.slice(5).trim());
        } catch {
          continue;
        }
        if (event.type === "status" && event.label) {
          handlers.onStatus?.(event.label, event.stage || "");
          await paint();
        } else if (event.type === "delta" && event.text) {
          handlers.onDelta?.(event.text);
          await paint();
        } else if (event.type === "done" && event.message) {
          handlers.onDone?.(event.message, event.title);
        } else if (event.type === "error") {
          handlers.onError?.(event.detail || "The exploration could not continue.");
        }
      }
    }
  },
  concepts: (domain?: string) =>
    request<Concept[]>(`/api/concepts${domain ? `?domain=${domain}` : ""}`),
  concept: (slug: string) => request<Concept>(`/api/concepts/${slug}`),
  research: (params: string) => request<ResearchResult>(`/api/research?${params}`),
  explainBrain: (experience: string) =>
    request<BrainChain>("/api/explain-brain", {
      method: "POST",
      body: JSON.stringify({ experience }),
    }),
  thoughtExplorer: (thought: string, situation?: string) =>
    request<ThoughtResult>("/api/thought-explorer", {
      method: "POST",
      body: JSON.stringify({ thought, situation }),
    }),
  insights: () => request<Insight[]>("/api/insights"),
  updateInsight: (id: string, status: string, correction?: string) =>
    request(`/api/insights/${id}`, {
      method: "POST",
      body: JSON.stringify({ status, correction }),
    }),
  experiments: () => request<Experiment[]>("/api/experiments"),
  createExperiment: (body: Partial<Experiment> & { name: string; protocol: string }) =>
    request<Experiment>("/api/experiments", { method: "POST", body: JSON.stringify(body) }),
  updateExperiment: (id: string, body: Partial<Experiment>) =>
    request<Experiment>(`/api/experiments/${id}`, { method: "POST", body: JSON.stringify(body) }),
  savedConcepts: () => request<{ slug: string; name: string; definition: string }[]>("/api/saved-concepts"),
  saveConcept: (slug: string) =>
    request("/api/saved-concepts", { method: "POST", body: JSON.stringify({ slug }) }),
  exportData: () => request<unknown>("/api/privacy/export"),
  deleteAccount: (password: string, confirmation = "DELETE") =>
    request("/api/privacy/delete-account", {
      method: "POST",
      body: JSON.stringify({ password, confirmation }),
    }),
  admin: () => request<AdminOverview>("/api/admin/overview"),
};

export type ResearchResult = {
  query: string;
  short_answer: string;
  mechanisms: string[];
  evidence_strength: string;
  disagreement: string;
  limitations: string;
  concepts: Concept[];
  papers: CitationLike[];
  live: CitationLike[];
};

export type CitationLike = {
  id?: string;
  title: string;
  year?: number | null;
  journal?: string;
  doi?: string | null;
  pmid?: string | null;
  study_type?: string;
  evidence_strength?: string;
  url?: string;
  abstract?: string;
  findings?: string;
  limitations?: string;
  authors?: string[];
  source?: string;
};

export type ThoughtResult = {
  situation: string;
  thought: string;
  interpretation: string;
  evidence_for: string[];
  evidence_against_or_missing: string[];
  alternatives: string[];
  emotion: string;
  behavior: string;
  outcome: string;
  next_question: string | null;
  disclaimer: string;
};

export type AdminOverview = {
  counts: Record<string, number>;
  papers: Record<string, unknown>[];
  safety: Record<string, unknown>[];
  traces: Record<string, unknown>[];
};

export type { StructuredReply };
