# Deploy MIND

Economical production layout:

| Piece | Host | Notes |
|---|---|---|
| Frontend | [Vercel](https://vercel.com) | Next.js in `frontend/` |
| API | [Render](https://render.com) free Web Service | Docker image from repo root `Dockerfile` |
| Postgres | [Neon](https://neon.tech) free | `DATABASE_URL` + `DATABASE_URL_SYNC` |

Browser traffic stays first-party on Vercel: `/api/*` is proxied to Render so `mind_session` cookies work.

```text
User → https://your-app.vercel.app
         └─ /api/*  →  https://mind-api.onrender.com/api/*
```

## Prerequisites

1. GitHub account + this repo pushed (private is fine)
2. Accounts: Vercel, Render, Neon
3. A Groq key from [console.groq.com](https://console.groq.com) (or another LLM key)

Generate secrets locally (do not commit):

```bash
chmod +x scripts/generate-secrets.sh
./scripts/generate-secrets.sh
```

## 1. Neon database

1. Create a project → copy the connection string.
2. Set:

| Env | Value |
|---|---|
| `DATABASE_URL` | `postgresql+asyncpg://…` (add `?ssl=require` if missing) |
| `DATABASE_URL_SYNC` | `postgresql://…` (same host/db/user, no `+asyncpg`) |

On first boot the API runs `create_all`, auth schema ensure, and seeds concepts if the DB is empty.

## 2. Render (API)

Option A — Blueprint:

1. Push this repo to GitHub
2. Render → **New → Blueprint** → select the repo (`render.yaml`)
3. Fill every `sync: false` env var in the dashboard

Option B — Manual Web Service:

- **Root directory:** repo root  
- **Dockerfile path:** `./Dockerfile`  
- **Health check:** `/api/health`

Required env (also listed in `render.yaml`):

| Key | Example |
|---|---|
| `APP_ENV` | `production` |
| `COOKIE_SECURE` | `true` |
| `AUTH_REQUIRE_VERIFIED` | `false` until SMTP/email is configured |
| `FRONTEND_ORIGIN` | `https://mind-phi-hazel.vercel.app` |
| `BACKEND_ORIGIN` | `https://mind-api-6z54.onrender.com` |
| `GROQ_API_KEY` | your key |
| secrets | from `scripts/generate-secrets.sh` |
| DB URLs | from Neon |

After deploy, open `https://<service>.onrender.com/api/health` — expect `"ok": true` and `"llm": true`.

Free Render services sleep when idle; the first request after sleep can take ~30–60s.

## 3. Vercel (frontend)

1. Import the GitHub repo in Vercel
2. **Root Directory:** `frontend`
3. Framework: Next.js (auto)
4. Environment variable (or rely on committed `frontend/.env.production`):

| Key | Value |
|---|---|
| `BACKEND_ORIGIN` | `https://mind-api-6z54.onrender.com` (no trailing slash) |

5. Deploy → copy the production URL
6. Update Render `FRONTEND_ORIGIN` to that URL (comma-separate preview URLs if needed)
7. Redeploy the API if the origin changed

Optional: set `BACKEND_ORIGIN` for Preview deployments to the same Render URL.

## 4. Smoke test

1. Open the Vercel URL
2. Register → log in → start a conversation
3. Confirm streaming replies and that you stay signed in after refresh
4. `GET /api/health` via the site (`/api/health`) should proxy to Render

## Email verification (optional)

Production defaults to requiring verified email when `AUTH_REQUIRE_VERIFIED` is unset. The blueprint sets it to `false` so signup works without SMTP.

To enable verification later: configure `SMTP_URL` or `EMAIL_PROVIDER_API_KEY`, set `AUTH_REQUIRE_VERIFIED=true`, and redeploy.

## Local Docker (optional)

```bash
docker build -t mind-api .
docker run --env-file .env -p 8000:8000 mind-api
```

Do not bake `.env` into the image.

## Cost baseline

- Vercel Hobby, Render free web, Neon free, Groq free tier — $0 to start
- Upgrade Render/Neon when you need no-sleep or more DB storage

## Troubleshooting

| Symptom | Fix |
|---|---|
| Login works then immediately logged out | Cookie proxy / `COOKIE_SECURE`; confirm `BACKEND_ORIGIN` on Vercel |
| `403 Invalid request origin` | Set Render `FRONTEND_ORIGIN` to the exact Vercel HTTPS origin |
| `502 Backend unreachable` | Render asleep or wrong `BACKEND_ORIGIN` |
| `"llm": false` on health | Set `GROQ_API_KEY` (or another provider key) on Render |
| DB connection errors | Neon SSL (`ssl=require`); async vs sync URL schemes |

## Security checklist (prod)

- [ ] Unique secrets (not the `.env.example` placeholders)
- [ ] `.env` / secrets never committed
- [ ] `APP_ENV=production`, `COOKIE_SECURE=true`
- [ ] `LOG_CONVERSATION_CONTENT=false`
- [ ] `FRONTEND_ORIGIN` locked to your real frontend host(s)
