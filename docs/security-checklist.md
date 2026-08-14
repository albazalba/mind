# Security checklist

Use before every production deploy. See `docs/security-audit.md` for findings and rationale.

## Secrets

- [ ] `APP_SECRET_KEY`, `AUTH_SECRET`, `SESSION_SECRET`, `JWT_SECRET`, `ENCRYPTION_KEY` are unique random values (not repo defaults)
- [ ] `DATABASE_URL` uses production credentials (not `mind:mind@localhost`)
- [ ] `GROQ_API_KEY` (or chosen LLM key) is set only in Render/host secrets
- [ ] No secrets in git working tree or recent commits
- [ ] `frontend/.env.production` is not tracked in git (use Vercel env vars)
- [ ] Any credential ever pasted in chat or committed has been **rotated**

## Authentication & sessions

- [ ] `APP_ENV=production`
- [ ] `COOKIE_SECURE=true` behind HTTPS
- [ ] `AUTH_REQUIRE_VERIFIED=true` when transactional email works
- [ ] `FRONTEND_ORIGIN` matches exact Vercel URL(s)
- [ ] OAuth redirect URIs are HTTPS and exact
- [ ] First admin bootstrap is intentional (`ADMIN_EMAIL` or known first user)
- [ ] Password reset revokes other sessions (tested)
- [ ] Logout revokes server session (tested)

## Authorization & data isolation

- [ ] User A cannot read User B conversations (IDOR test)
- [ ] Admin APIs require `require_admin` server-side
- [ ] Export and delete require re-authentication
- [ ] User memory is not mixed into public knowledge retrieval

## AI & safety

- [ ] Conversation pipeline safety gate active
- [ ] Feature endpoints (`explain-brain`, `thought-explorer`) safety gated
- [ ] Citations only shown with DOI/PMID in store
- [ ] LLM rate limits configured (or accepted risk documented)
- [ ] Groq/provider data handling reviewed for production tier

## Frontend

- [ ] No `NEXT_PUBLIC_*` secrets
- [ ] Login `next` redirect validated (relative paths only)
- [ ] Citation links use http/https only
- [ ] Security headers present (CSP, HSTS, nosniff, frame deny)
- [ ] `/app`, `/admin`, auth routes noindex

## Logging & privacy

- [ ] Conversation bodies absent from application logs
- [ ] Passwords/tokens absent from logs and error responses
- [ ] Analytics does not send message/thought/diagnostic content
- [ ] Privacy page accurately describes data flows

## Infrastructure

- [ ] Redis reachable for auth rate limits (production)
- [ ] Health endpoint does not leak config in production
- [ ] `/dev/outbox` unreachable outside development
- [ ] CORS allows only trusted frontend origins
- [ ] FastAPI `/docs` disabled in production (recommended)

## Testing & CI

- [ ] `pytest` auth + security tests passing
- [ ] `npm run lint` and `npm run build` passing
- [ ] Dependency audit reviewed (`npm audit`)
- [ ] Secret scanning in CI (gitleaks/trufflehog — recommended)

## Legal (requires counsel — not engineering sign-off)

- [ ] Privacy policy reviewed for target jurisdictions
- [ ] Terms of service reviewed
- [ ] Mental-health / medical disclaimers adequate
- [ ] AI provider DPAs reviewed
- [ ] No unsupported “compliant with GDPR/HIPAA” claims in marketing
