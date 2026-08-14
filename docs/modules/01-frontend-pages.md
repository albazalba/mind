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
| `/` | `app/page.tsx` | Marketing home; cluster links; Organization + WebSite JSON-LD |
| `/neuroscience`, `/neuroscience/[slug]` | `app/neuroscience/**` | Pillar + concept pages from `content/knowledge` |
| `/psychology`, `/psychology/[slug]` | `app/psychology/**` | Psychology cluster |
| `/brain-and-behavior`, `/brain-and-behavior/[slug]` | `app/brain-and-behavior/**` | Lived-question cluster |
| `/research` | `app/research/page.tsx` | Curated research cards + explorer; `?q=` is `noindex` |
| `/research/[slug]` | `app/research/[slug]/page.tsx` | Research topic pages (library only) |
| `/about` `/editorial` `/methodology` `/disclaimer` `/contact` | `app/*/page.tsx` | Trust / E-E-A-T |
| `/privacy` `/terms` | policy pages | |
| `/[slug]` | `app/[slug]/page.tsx` | 301 map from legacy flat slugs (`permanentRedirect` + `next.config`) |
| `/llms.txt` | `app/llms.txt/route.ts` | AI-discovery index of public knowledge URLs |
| `/login` | `app/login/page.tsx` | Email/password, optional MFA OTP, OAuth links · **noindex** |
| `/register` | `app/register/page.tsx` | Name + email + password (12+) · **noindex** |
| `/forgot-password` | `app/forgot-password/page.tsx` | Generic “if account exists…” copy · **noindex** |
| `/reset-password` | `app/reset-password/page.tsx` | Token from query string · **noindex** |
| `/verify-email` | `app/verify-email/page.tsx` | Verify email or confirm email-change · **noindex** |
| `/auth/callback` | `app/auth/callback/page.tsx` | Post-OAuth redirect → `/app` · **noindex** |
| `/admin` | `app/admin/page.tsx` | Admin desk · **noindex** |

Public knowledge pages are server-rendered from `frontend/content/knowledge`. Citations must exist in that catalog (DOI/PMID from `seed_data.py`). `app/sitemap.ts` lists only public URLs. `app/robots.ts` blocks `/app`, `/api`, auth, `/settings`.

Auth and studio layouts export `robots: noindex`. `X-Robots-Tag` is also set in `next.config.ts`.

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

- New page → add row to this table + sitemap/robots if public SEO. Knowledge pages go in `frontend/content/knowledge` (not a one-off markdown dump).
- Auth-gated page → ensure middleware matcher covers it **and** noindex layout / `X-Robots-Tag`.
- Auth-gated page → ensure middleware matcher covers it.
- New API call → add to `frontend/lib/api.ts` and document in `03-backend-api.md` if new endpoint.
