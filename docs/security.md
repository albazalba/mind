# Security

## Assumptions

- HTTPS in production (`COOKIE_SECURE=true`)
- Secrets are not the repository defaults
- Redis is available in production for distributed rate limits
- Conversations are never placed in logs, email subjects, or URLs

## Controls

| Area | Implementation |
|---|---|
| Passwords | Argon2id via passlib; length 12–128; no composition theatre |
| Sessions | Opaque tokens, hashed at rest, rotatable, revocable |
| CSRF | SameSite=Lax + Origin/Referer check on cookie-authenticated writes |
| Rate limits | Redis when reachable, in-memory fallback; stricter on login/reset |
| Enumeration | Generic login/register/forgot responses; dummy hash for timing |
| Authorization | `require_verified`, `require_admin`, `require_reauth`, ownership checks |
| Headers | nosniff, referrer-policy, frame deny, permissions-policy, HSTS in prod |
| Audit | `security_events` without tokens, passwords, or conversation bodies |

## Account status

`pending_verification`, `active`, `suspended`, `deactivated`, `deleted`. Suspended and deleted accounts cannot use the API.

## MFA / passkeys

TOTP is implemented. Recovery codes are shown once and stored hashed. Passkeys/WebAuthn are the intended next authenticator type (`MFAFactor.type`); do not add SMS as a primary factor.

## Production requirements

1. Replace `APP_SECRET_KEY`, `JWT_SECRET`, `AUTH_SECRET`, `ENCRYPTION_KEY`
2. `COOKIE_SECURE=true`
3. Real transactional email
4. Redis for rate limits
5. Configure Google/Apple only with verified redirect URIs
6. Run migrations / allow startup `create_all` + `ensure_auth_schema`
7. API **refuses to start** in production if default secrets remain (`assert_production_secrets` in `config.py`)

Full audit: `docs/security-audit.md`. Pre-deploy checklist: `docs/security-checklist.md`.
