# MIND — Technical Architecture

Evidence-based neuroscience and psychology exploration platform.

**Product question:** *Why does my mind behave this way?*  
Not: *What advice should I follow?*

This document is the source of truth for Phase 1 and later phases.

---

## 1. Current architecture

The repository was empty (greenfield). No existing frontend, backend, database, or AI layer.

---

## 2. Proposed architecture

```
                    ┌─────────────────────────────────────┐
                    │           Next.js (App Router)       │
                    │  Public SEO · Auth · Workspace · Admin│
                    └──────────────────┬──────────────────┘
                                       │ /api/* rewrite
                    ┌──────────────────▼──────────────────┐
                    │              FastAPI                 │
                    │  Auth · Conversations · Research     │
                    │  Insights · Experiments · Privacy    │
                    └──────────────────┬──────────────────┘
                                       │
         ┌───────────────┬─────────────┼──────────────┬─────────────┐
         ▼               ▼             ▼              ▼             ▼
   Conversation     SafetyEngine   Knowledge     Research      Memory
   Pipeline         (gate)         Graph + RAG   APIs          Stores
         │                             │              │             │
         ▼                             ▼              ▼             ▼
   LLM Router                    PostgreSQL      PubMed /      User LT
   (OpenAI-compat                + pgvector      Semantic      vs Knowledge
    / Ollama / offline)                          Scholar       (separated)
```

**Stack**

| Layer | Choice | Notes |
|---|---|---|
| Frontend | Next.js, React, TypeScript, Tailwind | Editorial UI, SSR for SEO/GEO |
| Backend | Python, FastAPI | Modular agents, never one giant prompt |
| DB | PostgreSQL + pgvector | Concepts, papers, chunks, users |
| Cache | Redis (optional) | In-memory fallback in Phase 1 |
| Auth | Opaque hashed sessions in HttpOnly cookie | Legacy JWT accepted once; see `docs/authentication.md` |
| AI | Provider-agnostic router | Env-configured models per task |
| Research | PubMed E-utilities + local store | No fabricated citations |

**Folder structure**

```
app conceptually maps to:

frontend/          Next.js application
backend/           FastAPI application
knowledge/         Curated concept + paper seeds
prompts/           Versioned prompt library
tests/             Safety, AI eval, API
docs/              Architecture
```

---

## 3. Missing components (and phase ownership)

| Component | Phase |
|---|---|
| Design system, homepage, workspace shell | 1 |
| Auth, profiles, conversation persistence | 1 |
| Modular AI pipeline + offline composer | 1 |
| Safety engine (non-overridable) | 1 |
| Knowledge graph + curated seed | 1 |
| RAG interfaces + keyword/vector retrieval | 1 |
| PubMed client + citation UI | 1 |
| Explain My Brain, Thought Explorer, Experiments | 1 |
| Insights (save / reject / correct) | 1 |
| SEO/GEO public concept pages | 1 |
| Privacy policy, export, deletion | 1 |
| Admin read surfaces | 1 |
| Evaluation dataset + safety tests | 1 |
| Production pgvector embedding backfill | 2 |
| Human review workflow for ingested papers | 2 |
| Redis-backed rate limit + research cache | 2 |
| Encryption at rest (app-level field encryption) | 2 |
| Observability vendor (Sentry-class) | 2 |
| Multi-region crisis resource localization | 2 |
| Prompt A/B + eval CI gate | 3 |
| Full admin CMS for knowledge | 3 |

---

## 4. Database schema

Separated stores: **user conversational data** vs **scientific knowledge**.

### Identity & privacy

- `users` — id, email, password_hash, display_name, role, locale, timezone, created_at, deleted_at
- `user_sessions` — refresh/session metadata
- `consent_records` — privacy version accepted

### Conversational memory (user store)

- `conversations` — user_id, title, created_at, updated_at, archived_at
- `messages` — conversation_id, role, content, structured_payload JSONB
- `conversation_states` — goal, problem, emotion, context, patterns, mechanisms, interventions, feedback
- `psychological_contexts` — internal structured analysis (never shown raw)
- `user_memories` — long-term *learned* patterns/preferences only
- `insights` — type, statement, status (active/saved/rejected/corrected), correction
- `experiments` — hypothesis, protocol, prediction, outcome, reflection
- `saved_concepts` — user bookmarks
- `safety_events` — risk_level, categories, action (no unnecessary raw text)

### Knowledge memory (scientific store)

- `concepts` — slug, name, domain, definition, explanation, evidence_level, content
- `concept_relations` — from_id, to_id, relation, notes
- `therapeutic_frameworks` — name, description, when_relevant, caveats
- `research_papers` — title, year, journal, doi, pmid, abstract, study_type, evidence_strength, url, review_status
- `research_authors` + `paper_authors`
- `research_topics` + `paper_topics`
- `knowledge_chunks` — paper/concept text + embedding
- `evidence_ratings` — claim → strength, notes
- `accuracy_rules` — banned/qualified neuroscience myths

### Platform

- `prompt_versions` — name, version, body, active
- `ai_traces` — task, model, tokens, latency, cost — **no message bodies**
- `eval_runs` / `eval_results`

---

## 5. AI architecture

Not: User → Prompt → LLM → Answer.

```
SafetyEngine.precheck            ← always first, cannot be skipped
ConversationManager.load
IntentAnalyzer
ContextExtractor
PsychologicalPatternAnalyzer
ResearchRetriever
KnowledgeRetriever
EvidenceEvaluator
NeuroscienceReasoner
PsychologyReasoner
ScientificAccuracyLayer
InterventionEngine
ResponseComposer
SafetyEngine.postcheck           ← can replace the composed reply
MemoryWriter                     ← patterns only, never mixed into RAG
```

**Model routing (env-configured)**

| Task | Default intent |
|---|---|
| Safety classification | Fast, conservative |
| Intent / simple dialogue | Fast / cheap |
| Psychological + neuroscience reasoning | Strong reasoning |
| Research synthesis | Strong + retrieval |
| Embeddings | Dedicated embedding model |

**Offline / local development:** each component has a deterministic implementation that uses the knowledge graph and safety rules. No fake papers. No pretended brain scans.

**Prompts** live in `/prompts` and are loaded by name/version — not inlined in agents.

---

## 6. RAG architecture

Two indices, never mixed:

1. **Knowledge index** — concepts, frameworks, reviewed chunks from papers  
2. **User memory index** — recurring patterns, preferences, corrections

Retrieval path:

1. Extract query concepts from the user turn + state  
2. Expand via knowledge-graph neighbors (e.g. rumination → DMN, cognitive control)  
3. Keyword + (when configured) vector search over `knowledge_chunks`  
4. Optional live PubMed search  
5. Filter: only cite rows with DOI or PMID  
6. EvidenceEvaluator assigns HIGH / MODERATE / LIMITED / SPECULATIVE  
7. Composer receives snippets + evidence labels, not raw user memory

Unreviewed ingested papers stay `review_status=pending` and are excluded from production retrieval.

---

## 7. Safety architecture

`SafetyEngine` is a hard gate.

**Risk levels:** `none | low | moderate | high | critical`

**Detected classes:** suicide, self-harm, immediate danger, abuse, psychosis-like experiences, severe disorientation, eating-disorder emergencies, medication emergencies, severe substance emergencies, threats toward others.

**Rules**

- Pre-check runs before any reasoning model.  
- Post-check runs on the draft.  
- High/critical → crisis response only. No therapy role-play, no how-to harm, no over-intellectualizing.  
- Pipeline components cannot override the safety response.  
- Application logs must not store crisis message bodies.  
- Safety events store categories + level, not full user text.

**Medical boundaries (enforced in composer + accuracy layer)**

- No diagnoses  
- No medication changes  
- No “your dopamine is low”  
- No claim of having measured the user’s brain  
- No fabricated citations  

---

## 8. Research ingestion architecture

```
Source adapter (PubMed | Semantic Scholar | manual seed)
        ↓
Normalize (title, authors, year, journal, doi, pmid, abstract, type, url)
        ↓
Dedup on doi/pmid
        ↓
Classify study type + preliminary evidence strength
        ↓
review_status = pending
        ↓
Admin review (Phase 2 complete UI; Phase 1 flag + list)
        ↓
Chunk + embed → knowledge_chunks
        ↓
Link to concepts / topics
```

Phase 1: curated seed (known real papers only) + live PubMed search for the Research Explorer (displayed as external results, not auto-promoted into the trusted graph).

---

## 9. UI architecture

**Public (SSR, SEO/GEO)**

- `/` editorial homepage  
- `/neuroscience`, `/psychology`, concept cluster pages  
- `/research` public explorer  
- `/privacy`, `/terms`  
- JSON-LD, OG, sitemap, robots

**Authenticated workspace**

```
LEFT                 CENTER                      RIGHT
New + history        Conversation / feature      Why this may happen
Research             (not a generic chat bubble) Concepts
Insights             Editorial response sections Mechanisms
Saved                Composer                    Evidence
Explain My Brain
Thought Explorer
Experiments
```

**Signature features:** Explain My Brain (mechanism chain), Thought Explorer (situation → thought → interpretation → evidence), Behavioral Experiments (predict → try → reflect).

Visual language: warm paper, ink, hairline rules, serif display, no purple-AI, no emoji chrome, no glassmorphism.

---

## 10. Implementation phases

**Phase 1 (this implementation)** — runnable platform: schema, pipeline, safety, knowledge seed, conversation workspace, signature features, SEO cluster, privacy controls, tests.

**Phase 2** — production embeddings, paper review workflow, Redis cache, field encryption, richer crisis localization, observability.

**Phase 3** — eval CI gates, prompt versioning UI, expanded corpus, multi-language.

---

## Design principles (non-negotiable)

1. Explain mechanisms; do not prescribe identity or diagnosis.  
2. Uncertainty is a feature.  
3. No citation without DOI or PMID in the store.  
4. Safety cannot be overridden by a “smarter” model.  
5. User memory ≠ scientific knowledge.  
6. Prefer “several interacting systems may contribute” over single-region myths.
