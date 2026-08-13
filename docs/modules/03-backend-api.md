# Backend API

**Path:** `backend/app/api/**`, entry `backend/app/main.py`  
**Stack:** FastAPI, Pydantic, SQLAlchemy AsyncSession  
**Depends on:** `services.auth`, `auth.*`, `agents.*`, `retrieval.*`, `models`, `ai`

## How it works

`main.py` mounts routers under `/api`, adds CORS + `OriginGuardMiddleware` + `SecurityHeadersMiddleware`, runs `create_all` + `ensure_auth_schema` on startup, seeds concepts if empty.

`FRONTEND_ORIGIN` may be a comma-separated list; CORS and the origin guard allow every listed host. Production Docker image is built from the repo-root `Dockerfile` (includes `prompts/` + `knowledge/`).

Handlers stay thin: validate input → authorize → call agent/service → return safe JSON. Never trust `userId` from the client; use session user.

## Endpoints

### Health
- `GET /api/health` — env, LLM provider/model, database kind

### Auth (`/api/auth`)
- register, login, logout, me
- verify-email, resend-verification
- forgot-password, reset-password
- change-password, reauthenticate
- change-email, confirm-email-change
- providers, `GET /dev/outbox` (non-production)

### Security (also `/api/auth`)
- sessions list / revoke / revoke-others / revoke-all
- mfa start / confirm / disable

### OAuth (`/api/auth/oauth`)
- `{provider}/start`, `{provider}/callback` (Google when configured)

### Conversations (`/api/conversations`)
- CRUD list/create/get/delete
- `POST /{id}/messages` → `ConversationPipeline` (user-scoped)
- `POST /{id}/messages/stream` → SSE: `status` → `delta` (safe markdown) → `done` / `error`

### Research / knowledge
- `GET /api/research`
- `GET /api/concepts`, `GET /api/concepts/{slug}`
- `GET /api/papers/{paper_id}`

### Features
- `POST /api/explain-brain`
- `POST /api/thought-explorer`
- insights GET + update
- experiments GET/POST/update (conversation_id must be owned)
- saved-concepts GET/POST

### Privacy (`/api/privacy`)
- export, delete-account (require reauth)

### Admin (`/api/admin`)
- overview, accuracy-rules (`require_admin`)

## Authz patterns

| Helper | Use |
|---|---|
| `get_current_user` | Any authenticated route |
| `require_verified` | App features when verification required |
| `require_admin` | Admin |
| `require_reauth` / `recently_reauthed` | Sensitive settings |
| Ownership filters | `Model.user_id == user.id`; 404 on miss (IDOR-safe) |

## Change checklist

- New endpoint → document here + frontend `api.ts` if UI needs it.
- Protected data → scope by session user; add/extend tests in `tests/auth` or feature tests.
- Do not log conversation bodies.
