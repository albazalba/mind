# Security audit report

**Date:** 2026-08-14  
**Scope:** Full repository (frontend, backend, deployment, docs, git history)  
**Status:** Engineering audit — **not** legal compliance certification

---

## Executive summary

MIND is architecturally appropriate for a privacy-sensitive AI product: HttpOnly session cookies, Argon2id passwords, server-side authorization, separated public knowledge vs user memory, citation integrity checks, and a safety gate on the main conversation pipeline.

**Critical gaps found:** default secrets could ship to production without code-level enforcement (now fixed with startup validation); feature endpoints bypassed the safety gate (now fixed); dev email outbox could expose reset tokens if `APP_ENV` was mis-set (tightened).

**Remaining high priorities:** LLM endpoint rate limiting, legacy JWT session fallback, OAuth state in process memory, dependency CVEs in Next.js transitive deps, and several items requiring **professional legal review** (privacy policy completeness, cross-border transfers, health-adjacent claims).

---

## Production readiness gate

| Area | Result | Notes |
|------|--------|-------|
| Secrets | **PASS** (after fixes) | Startup validation added; rotate any credential ever shared in chat |
| Authentication | **PASS** | Argon2id, opaque sessions, MFA, reauth for sensitive ops |
| Authorization | **PASS** | IDOR tests; ownership filters on all user resources |
| User data isolation | **PASS** | Memory scoped by `user_id`; knowledge store separate |
| AI security | **PARTIAL → PASS** | Conversation pipeline gated; feature endpoints now gated |
| RAG security | **PASS** | Public knowledge only in retrieval; no user content in global index |
| Database security | **PASS** | SQLAlchemy ORM; parameterized queries |
| API security | **PARTIAL** | Auth enforced; LLM rate limits missing |
| Frontend exposure | **PASS** (after fixes) | No secrets in bundle; open redirect fixed |
| Logging | **PASS** | No conversation bodies in logs |
| Third-party services | **DOCUMENTED** | Groq, Neon, Render, Vercel — see inventory below |
| Dependency security | **NEEDS WORK** | 3 high npm advisories (postcss/sharp via Next) |
| Privacy architecture | **PASS** | Export/delete/reauth; data inventory in `/privacy` |
| Legal-risk review | **NEEDS LEGAL REVIEW** | Disclaimers present; not verified by counsel |
| Data deletion | **PASS** | Privacy API with reauth |
| Data export | **PASS** | Privacy export endpoint |

---

## Critical findings

### CRIT-01 — Default secrets in production (FIXED)

**Location:** `backend/app/config.py`  
**Risk:** Session forgery, MFA decryption failure, DB compromise if defaults deploy.  
**Fix:** `assert_production_secrets()` runs at API startup when `APP_ENV=production`.  
**Action:** Verify Render/Vercel env vars are set; rotate if defaults were ever deployed.

### CRIT-02 — Feature endpoints bypassed safety gate (FIXED)

**Location:** `backend/app/api/features.py`, `explain_brain.py`, `thought_explorer.py`  
**Risk:** Crisis/self-harm content sent to LLM without crisis response.  
**Fix:** `assess_feature_text()` blocks before LLM; tests in `tests/auth/test_feature_safety.py`.

---

## High risk findings

### HIGH-01 — No rate limiting on LLM endpoints (OPEN)

**Location:** `conversations.py`, `features.py`, `research.py`  
**Risk:** Cost abuse, availability DoS by authenticated users.  
**Recommendation:** Per-user + per-IP limits on message send, explain-brain, thought-explorer, live PubMed search.

### HIGH-02 — Legacy JWT fallback bypasses session revocation (OPEN)

**Location:** `backend/app/services/auth.py`  
**Risk:** Old Bearer JWTs may work after password reset/logout.  
**Recommendation:** Remove JWT path or issue only opaque sessions; audit for any JWT issuance.

### HIGH-03 — Dev email outbox exposed auth tokens (MITIGATED)

**Location:** `backend/app/api/auth.py` `/dev/outbox`  
**Risk:** Account takeover if staging used `APP_ENV=staging`.  
**Fix:** Endpoint returns 404 unless `APP_ENV=development` exactly.

### HIGH-04 — Open redirect on login (FIXED)

**Location:** `frontend/app/login/page.tsx`  
**Risk:** Phishing via `/login?next=https://evil.com`.  
**Fix:** `safeInternalPath()` allows relative paths only.

### HIGH-05 — Neon DB password exposed in chat (OPEN — OPERATIONAL)

**Risk:** If Neon connection string was pasted in conversation, assume compromised.  
**Action:** **Rotate Neon password immediately**; update Render `DATABASE_URL`; review Neon access logs.

---

## Medium risk findings

| ID | Finding | Location | Status |
|----|---------|----------|--------|
| MED-01 | Health endpoint leaked env/LLM config | `main.py` | **FIXED** — production returns `{ok:true}` only |
| MED-02 | Regex-only safety engine | `safety/engine.py` | OPEN — LLM classifier prompt exists but unused |
| MED-03 | OAuth CSRF state in memory | `auth/oauth.py` | OPEN — breaks multi-worker; use Redis |
| MED-04 | MFA `mfa_token` not validated | `api/auth.py` | OPEN |
| MED-05 | First registered user becomes admin | `api/auth.py` | OPEN — set `ADMIN_EMAIL` in prod |
| MED-06 | Auth tokens in URL query strings | reset/verify pages | OPEN — Referer/history leakage |
| MED-07 | `frontend/.env.production` tracked in git | git | **MITIGATED** — added to `.gitignore`; untrack file |
| MED-08 | 502 responses leaked backend URL | proxy route | **FIXED** |
| MED-09 | llm-proxy read `../.env` from disk | llm-proxy route | **FIXED** — env var only |
| MED-10 | Middleware checks cookie presence only | `middleware.ts` | OPEN — backend validates on API calls |
| MED-11 | Admin gate client-side only | `admin/page.tsx` | OPEN — backend `require_admin` is authoritative |
| MED-12 | No Content-Security-Policy | `next.config.ts` | **FIXED** — baseline CSP added |
| MED-13 | Citation URLs not scheme-validated | `CitationCard.tsx` | **FIXED** — `safeExternalHref()` |
| MED-14 | `AUTH_REQUIRE_VERIFIED=false` in render.yaml | deploy config | OPEN — email verification optional in prod |
| MED-15 | Swagger/OpenAPI enabled | `main.py` | OPEN — disable in production |

---

## Low / informational

- Message length limits not enforced on conversation send
- Email addresses written to `backend/data/mail.log` in dev file provider
- `log_conversation_content` config flag unused (always off in practice)
- Bearer token in Authorization header supported (prefer cookie-only)
- npm audit: postcss/sharp CVEs via Next 15 — monitor Next upgrades
- No GitHub Actions CI or secret scanning in repo yet
- Docker runs as root (acceptable for Render free tier; harden later)
- No file upload surface found
- Analytics stub (`lib/analytics.ts`) blocks sensitive props — good

---

## Secrets scan (current tree)

| Item | Result |
|------|--------|
| Hardcoded API keys in source | **None found** |
| `.env` committed | **No** — only `.env.example`, `frontend/.env.local.example` |
| `frontend/.env.production` | Contains public URLs only (no API keys) — should not be in git |
| `NEXT_PUBLIC_*` secrets | **None** — only `NEXT_PUBLIC_SITE_URL` |
| GROQ/Neon keys in repo | **Not in current tree** |

### Git history

- `.env.example` with placeholder credentials committed in initial commit — **expected**
- No `gsk_`, live Neon passwords, or Groq keys found in git history via search
- If Neon password was shared outside git (e.g. chat), **rotate regardless of git scan**

---

## Environment variable classification

| Variable | Class | Notes |
|----------|-------|-------|
| `NEXT_PUBLIC_SITE_URL` | PUBLIC | SEO canonical URL |
| `BACKEND_ORIGIN` | PRIVATE | Server-only proxy target |
| `GROQ_API_KEY`, LLM keys | SECRET | Backend/Render only |
| `DATABASE_URL` | SECRET | Backend only |
| `APP_SECRET_KEY`, `AUTH_SECRET`, `SESSION_SECRET`, `JWT_SECRET`, `ENCRYPTION_KEY` | SECRET | Backend only |
| `GOOGLE_CLIENT_SECRET`, OAuth secrets | SECRET | Backend only |
| `FRONTEND_ORIGIN` | PRIVATE | CORS/CSRF config |

---

## Third-party services inventory

| Service | Purpose | Data sent | Sensitive? | Retention / training | Legal review? |
|---------|---------|-----------|------------|----------------------|---------------|
| **Groq** | LLM inference | User messages, system prompts (no email/password) | Yes — psychological content | Per Groq API terms — verify enterprise/data policy | Yes |
| **Neon Postgres** | Primary DB | All account + conversation data | Yes | Neon retention/backup policy | Yes |
| **Render** | API hosting | Logs, env secrets | Infrastructure | Render logs retention | No |
| **Vercel** | Frontend + proxy | Request metadata, cookies forwarded | Session cookies | Vercel analytics if enabled | Yes if analytics on |
| **PubMed/NCBI** | Live research search | Search queries | Possibly | Public API | Low |
| **Google OAuth** (optional) | Sign-in | OAuth tokens, email | Account PII | Google policies | Yes if enabled |
| **Email provider** (optional) | Transactional mail | Email, reset links | Yes | Provider-dependent | Yes |

**Do not claim** Groq or any provider “never stores data” without verifying current documentation and contract tier.

---

## Privacy data inventory (engineering view)

| Data | Why | Storage | Access | Retention | Deletion |
|------|-----|---------|--------|-----------|----------|
| Email, password hash, display name | Account | Postgres `users` | User + admin | Until account deleted | Account delete API |
| Session tokens (hashed) | Auth | Postgres `auth_sessions` | System | Configurable days | Logout / password reset |
| Conversations + messages | Product | Postgres | Owner only | Until user deletes | Per-conversation + account delete |
| User memory patterns | Personalization | Postgres `user_memories` | Owner only | Until deleted | Account delete |
| Insights, experiments | Product features | Postgres | Owner only | Until deleted | Account delete |
| Safety events | Audit | Postgres | Admin/system | Not user-deletable today | **Gap — document retention** |
| IP on sessions | Security | Postgres | User sees hint | Session lifetime | Session revoke |
| AI provider requests | Inference | Groq (transient) | Provider | Provider policy | N/A |

---

## AI security

**Strengths:**
- System prompts in `prompts/` — not exposed to client
- Citation composer strips unverified references
- Safety blocks pipeline before/after LLM on conversations
- Feature endpoints now use same safety gate

**Gaps:**
- Regex safety can be evaded — consider LLM classifier for ambiguous cases
- Prompt injection: user text embedded in JSON packets — partial mitigation via system prompts
- No rate limits on token spend
- User content sent to Groq — disclosed in privacy page; needs DPA/legal review for production

**RAG isolation:** `MemoryStore` and `KnowledgeRetriever` are separate. User memory queries always filter `user_id`. Public knowledge catalog is static/seed — no user embeddings in global search.

---

## Legal / compliance considerations (NOT legal advice)

### Product positioning — generally appropriate

Copy positions MIND as **educational**, not a clinician, not diagnostic, not crisis service (home, footer, privacy, terms, disclaimer pages).

### Items requiring legal review

1. **Privacy policy** — draft-level; needs jurisdiction-specific clauses (GDPR, UAE PDPL, etc.)
2. **Terms of use** — present but not counsel-reviewed
3. **AI + mental health adjacent claims** — avoid “diagnoses”, “treats”, “clinical”
4. **Cross-border data transfer** — user content to Groq (US) from international users
5. **Children/minors** — no age gate; product appears adult-oriented but not enforced
6. **Research copyright** — catalog uses metadata/abstracts; verify no full-text republication
7. **HIPAA/GDPR “compliance”** — **do not claim** without formal assessment

### Recommended disclaimer language (already largely present)

- Not medical advice / not emergency services
- Citations only with DOI/PMID in store
- AI may be wrong; professional assessment required for diagnosis

---

## Dependency risks

```
npm audit (frontend): 3 high — postcss, sharp (Next.js transitive)
pip-audit: not run in CI
```

**Action:** Track Next.js security releases; do not `npm audit fix --force` without testing (breaks to Next 16).

---

## Fixes applied in this audit

1. Production secret validation at startup (`assert_production_secrets`)
2. Safety gate on `/explain-brain` and `/thought-explorer`
4. Health endpoint minimal response in production
5. Login open redirect fix (`safeInternalPath`)
6. Citation URL scheme validation
7. Generic 502 errors from API proxy
8. Removed `../.env` fallback in llm-proxy
9. Removed `BACKEND_ORIGIN` from Next `env` block (client bundle risk)
10. Added CSP + HSTS headers
11. Added `frontend/.env.production` to `.gitignore`
12. Security tests for feature safety + production config
13. Updated `docs/security-checklist.md`

---

## Recommended remediation (prioritized)

### Immediate (before next production deploy)

1. Rotate Neon DB password if ever exposed
2. Confirm Render secrets are non-default (`APP_SECRET_KEY`, `AUTH_SECRET`, etc.)
3. Set `FRONTEND_ORIGIN` to exact Vercel URL
4. Set `AUTH_REQUIRE_VERIFIED=true` when email delivery works
5. Remove `frontend/.env.production` from git tracking: `git rm --cached frontend/.env.production`

### Short term (1–2 sprints)

6. Rate limit LLM endpoints (Redis-backed)
7. Remove JWT legacy auth path
8. Move OAuth state to Redis
9. Validate MFA token on step-up login
10. Add CI: pytest, eslint, `npm audit`, gitleaks/trufflehog
11. Disable FastAPI `/docs` in production
12. Move reset/verify tokens from query string to POST body

### Medium term

13. Strengthen safety with LLM classifier tier
14. Server-side admin route guard in Next middleware (optional)
15. Document safety event retention + user rights
16. Professional privacy policy + terms review
17. Groq enterprise/DPA review for sensitive workloads

---

## Items requiring professional legal review

- Privacy policy completeness and jurisdiction coverage
- Terms of service and acceptable use
- AI provider data processing agreements
- Health-adjacent marketing copy
- Children's privacy if minors may access
- Cross-border transfer mechanisms (SCCs, etc.)
- Copyright for research excerpts
- Whether product triggers medical device / SaMD regulations in target markets

---

## Related documents

- `docs/security.md` — control overview
- `docs/security-checklist.md` — pre-deploy checklist
- `docs/authentication.md` — auth architecture
- `docs/deploy.md` — production env vars

**Legal status:** This document is an engineering security assessment. It does **not** certify GDPR, HIPAA, UAE, or any other regulatory compliance.
