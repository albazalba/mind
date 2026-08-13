export type EvidenceLevel = "high" | "moderate" | "limited" | "speculative";

export type User = {
  id: string;
  email: string;
  display_name: string;
  role: string;
  status?: string;
  email_verified?: boolean;
  mfa_enabled?: boolean;
};

export type AuthSession = {
  id: string;
  current: boolean;
  created_at: string | null;
  last_used_at: string | null;
  user_agent: string | null;
  ip_hint: string | null;
};

export type ConversationSummary = {
  id: string;
  title: string;
  updated_at: string;
};

export type Citation = {
  title: string;
  year?: number | null;
  journal?: string;
  doi?: string | null;
  pmid?: string | null;
  study_type?: string;
  evidence_strength?: EvidenceLevel | string;
  url?: string;
  findings?: string;
  authors?: string[];
  source?: string;
};

export type Sidebar = {
  why: string;
  concepts: { slug: string; name: string; one_line: string; evidence_level?: string }[];
  mechanisms: { name: string; note: string; confidence: string }[];
  frameworks?: string[];
  citations: Citation[];
  uncertainty?: string[];
  evidence_level?: string;
};

export type StructuredReply = {
  markdown: string;
  sections?: Record<string, string>;
  sidebar?: Sidebar;
  experiments?: {
    name: string;
    rationale: string;
    protocol: string;
    observe?: string;
    caveat?: string;
  }[];
  safety?: { level: string; categories: string[]; blocked: boolean };
  clarifying?: { prompt: string; options: string[] } | null;
};

export type Message = {
  id: string;
  role: "user" | "assistant" | string;
  content: string;
  structured?: StructuredReply | null;
  created_at: string;
};

export type Concept = {
  slug: string;
  name: string;
  domain: string;
  definition: string;
  explanation?: string;
  content?: string;
  evidence_level: string;
  faq?: { q: string; a: string }[];
  related?: { slug: string; name: string; domain: string; definition: string }[];
  updated_at?: string;
};

export type Insight = {
  id: string;
  type: string;
  statement: string;
  rationale: string;
  status: string;
  correction?: string | null;
};

export type Experiment = {
  id: string;
  name: string;
  rationale: string;
  protocol: string;
  prediction?: string | null;
  outcome?: string | null;
  reflection?: string | null;
  status: string;
};

export type BrainNode = {
  id: string;
  title: string;
  body: string;
  systems: string[];
  confidence: string;
};

export type BrainChain = {
  input: string;
  topic?: string | null;
  disclaimer: string;
  nodes: BrainNode[];
  interrupt: { at: string; idea: string };
  concepts: string[];
  evidence_level: string;
};
