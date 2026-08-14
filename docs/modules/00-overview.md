# Overview

## What this product is

MIND is an evidence-based neuroscience and psychology exploration platform.

Core question: **Why does my mind behave this way?**  
Not: “What advice should I follow?”

Educational only — not a clinician, not diagnostic, not a crisis service.

## Conversation pipeline (product)

```text
intent → context → patterns → knowledge → evidence
  → neuroscience/psychology reasoning → interventions
  → safety gate → response
```

Scientific knowledge and personal conversational memory are stored separately. Citations require a real DOI or PMID in the store — never invent papers.

## Monorepo layout

```text
mind/
  frontend/     Next.js App Router UI
  backend/      FastAPI + agents + auth
  knowledge/    Domain README stubs (seed data is in backend)
  prompts/      Versioned LLM / system prompts
  tests/        pytest suites
  docs/         Architecture + module docs (this folder)
```

## Stack (whole product)

| Layer | Technology |
|---|---|
| Frontend | Next.js 15, React 19, TypeScript, Tailwind 3 |
| Backend | Python 3.9+, FastAPI, Uvicorn |
| ORM / DB | SQLAlchemy 2 async, PostgreSQL (+ pgvector), Alembic; SQLite fallback in dev |
| Cache | Redis (optional); in-memory fallback for rate limits |
| Auth | Opaque hashed sessions, Argon2id, TOTP MFA, OAuth scaffolding |
| AI | Provider auto-detect (Groq → Gemini → DeepSeek → OpenRouter → OpenAI → Ollama → offline) |

## Local run (canonical)

1. `docker compose up -d db redis`
2. Backend: venv + `pip install -r backend/requirements.txt` → `uvicorn app.main:app --port 8009`
3. Frontend: `npm run dev` with `BACKEND_ORIGIN` pointing at that port

Public SEO lives in `frontend/content/knowledge` (server-rendered cluster pages). Studio conversations stay behind `/app` and are not indexed. See `docs/modules/01-frontend-pages.md`.

## Production deploy

- Frontend → Vercel (`frontend/`, env `BACKEND_ORIGIN`)
- API → Render Docker (repo-root `Dockerfile` + `render.yaml`)
- DB → Neon (`DATABASE_URL` / `DATABASE_URL_SYNC`)
- Full checklist: [`docs/deploy.md`](../deploy.md)

## Change rule

Any structural change (new package, new route family, stack swap) must update this file and the affected module docs under `docs/modules/`.
