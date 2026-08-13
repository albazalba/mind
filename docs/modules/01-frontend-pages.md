# Frontend pages (routes)

**Path:** `frontend/app/**`  
**Stack:** Next.js 15 App Router, React 19, TypeScript, Tailwind  
**Depends on:** `frontend/lib/api.ts`, `frontend/features/*`, `frontend/components/*`, FastAPI via `/api` proxy

Production: Vercel serves `frontend/`; `app/api/[...path]` proxies to `BACKEND_ORIGIN` and rewrites `Set-Cookie` so sessions stick to the Vercel host. See `docs/deploy.md`.

## How routing works

- Public marketing/SEO pages sit under `frontend/app/` (no auth).
- Authenticated studio lives under `frontend/app/app/` with `app/app/layout.tsx` wrapping `WorkspaceShell`.
- `frontend/middleware.ts` requires cookie `mind_session` for `/app` and `/admin`; redirects logged-in users away from `/login` and `/register`.
- `/settings` redirects to `/app/settings` (`next.config.ts`).

## Public pages

| Route | File | Behavior |
|---|---|---|
| `/` | `app/page.tsx` | Marketing home; CTA to register / explore |
| `/[slug]` | `app/[slug]/page.tsx` | SEO topic pages from `content/topics.ts` |
| `/research` | `app/research/page.tsx` | Public research explorer |
| `/privacy` | `app/privacy/page.tsx` | Privacy policy |
| `/terms` | `app/terms/page.tsx` | Terms |
| `/login` | `app/login/page.tsx` | Email/password, optional MFA OTP, OAuth links |
| `/register` | `app/register/page.tsx` | Name + email + password (12+) |
| `/forgot-password` | `app/forgot-password/page.tsx` | Generic “if account exists…” copy |
| `/reset-password` | `app/reset-password/page.tsx` | Token from query string |
| `/verify-email` | `app/verify-email/page.tsx` | Verify email or confirm email-change |
| `/auth/callback` | `app/auth/callback/page.tsx` | Post-OAuth redirect → `/app` |
| `/admin` | `app/admin/page.tsx` | Admin desk; client checks `role === "admin"` then API |

## Studio pages (`/app`)

| Route | File | Behavior |
|---|---|---|
| `/app` | `app/app/page.tsx` | Studio home; start exploration |
| `/app/c/[id]` | `app/app/c/[id]/page.tsx` | Conversation + structured reply + right rail |
| `/app/explain` | `app/app/explain/page.tsx` | Explain My Brain |
| `/app/thoughts` | `app/app/thoughts/page.tsx` | Thought Explorer |
| `/app/experiments` | `app/app/experiments/page.tsx` | Experiments list / update |
| `/app/insights` | `app/app/insights/page.tsx` | Insights save/reject/correct |
| `/app/research` | `app/app/research/page.tsx` | In-app research UI |
| `/app/saved` | `app/app/saved/page.tsx` | Saved concepts |
| `/app/settings` | `app/app/settings/page.tsx` | Settings hub + sign out |
| `/app/settings/profile` | `…/profile/page.tsx` | Profile, email change, resend verify |
| `/app/settings/security` | `…/security/page.tsx` | Password, MFA, sessions (reauth) |
| `/app/settings/privacy` | `…/privacy/page.tsx` | Export + delete account (reauth) |

## API routes (Next)

| Route | File | Behavior |
|---|---|---|
| `/api/*` | `app/api/[...path]/route.ts` | Proxies to `BACKEND_ORIGIN` (default `8009`); used for SSE streams |
| `/api/llm-proxy` | `app/api/llm-proxy/route.ts` | Localhost-only Groq completions proxy |

## Change checklist

- New page → add row to this table + sitemap/robots if public SEO.
- Auth-gated page → ensure middleware matcher covers it.
- New API call → add to `frontend/lib/api.ts` and document in `03-backend-api.md` if new endpoint.
