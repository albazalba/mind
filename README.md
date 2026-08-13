# MIND

An evidence-based neuroscience and psychology exploration platform.

People do not come here for tips. They come to understand **why the mind is doing what it is doing** — and what, if anything, is worth experimenting with next.

MIND is an educational system. It is not a licensed clinician, not a diagnostic instrument, and not a crisis service.

## Product

A conversation is run through a pipeline:

intent → context → psychological patterns → knowledge retrieval → evidence → neuroscience / psychology reasoning → intervention design → **safety gate** → response

Scientific knowledge and personal conversational memory are stored separately. Citations are only shown when a DOI or PMID exists in the store.

## Stack

- **Frontend:** Next.js (App Router), TypeScript, Tailwind CSS
- **Backend:** Python, FastAPI
- **Database:** PostgreSQL + pgvector
- **Cache:** Redis (optional; in-memory fallback)
- **Models:** OpenAI-compatible APIs, Ollama, or the offline knowledge composer

## Quick start

```bash
cp .env.example .env
docker compose up -d db redis
cd backend && python -m venv .venv && source .venv/bin/activate
pip install -r requirements.txt
alembic upgrade head
python -m app.seed
uvicorn app.main:app --reload --port 8000
```

```bash
cd frontend
npm install
npm run dev
```

Open [http://localhost:3000](http://localhost:3000).

Local API: if port 8000 is already taken, the app uses `http://127.0.0.1:8002` (`frontend/.env.local`).

`LLM_PROVIDER=auto` selects the first available model, cheapest first:

1. `GROQ_API_KEY` — Llama 3.3 70B (recommended; free tier at [console.groq.com](https://console.groq.com))
2. `GEMINI_API_KEY` — Gemini 2.5 Flash
3. DeepSeek / OpenRouter / OpenAI if those keys are set
4. Local Ollama on port 11434
5. Offline knowledge composer if nothing is available

Do not invent citations. Only papers with a DOI or PMID in the store are shown.

## Environment

See `.env.example`. For the best quality-per-dollar, set `GROQ_API_KEY` and leave the other model keys blank.

## Deploy

Production target: **Vercel** (frontend) + **Render** (API Docker) + **Neon** (Postgres).

Step-by-step: [`docs/deploy.md`](docs/deploy.md). Generate secrets with `./scripts/generate-secrets.sh`.

## Tests

```bash
cd backend && pytest
cd frontend && npm run lint && npx tsc --noEmit
```

## Module documentation

Per-module docs (how each area works + stack) live in [`docs/modules/`](docs/modules/README.md).

Cursor is configured (`.cursor/rules/`) to **read those docs before changing code** and **update them when behavior changes**.

## Privacy

Conversations are treated as sensitive. Application logs and AI traces do not store message bodies. Users can export or delete their data from Settings.

## License

Private. All rights reserved unless otherwise stated.
