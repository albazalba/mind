# Backend authentication & authorization

**Paths:** `backend/app/auth/**`, `backend/app/services/auth.py`, `backend/app/api/{auth,security,oauth,privacy}.py`  
**Stack:** Argon2id (passlib), opaque session tokens (HMAC-hashed), PyJWT legacy fallback, pyotp TOTP, Fernet for MFA secrets, Redis-or-memory rate limits  
**Frontend:** HttpOnly cookie `mind_session`; never put session tokens in `localStorage`

## Separation of concerns

- **Authentication** — who is this? (`get_current_user`, sessions)  
- **Authorization** — what may they do? (`require_admin`, `require_verified`, ownership, reauth)

## Password service (`auth/passwords.py`)

- Hash: Argon2id (bcrypt verify + rehash supported)  
- Policy: min 12 / max 128; allow spaces/passphrases; no composition theatre  
- Never log or return password hashes in API bodies

## Sessions (`auth/sessions.py`)

- Cookie: `mind_session`, HttpOnly, SameSite=Lax, Secure in production  
- DB stores `token_hash` only  
- Rotate / revoke on login, logout, password reset, sensitive events  
- `reauth_at` window for sensitive ops (`reauth_minutes`, default 10)

## Tokens (`auth/tokens.py`)

Opaque `secrets.token_urlsafe` values; store HMAC-SHA256 hashes for email verify / reset / MFA challenge / email change.

## MFA (`auth/mfa.py`)

TOTP + hashed recovery codes (shown once). Passkeys intended as future `MFAFactor.type`. No SMS as primary MFA.

## OAuth (`auth/oauth.py` + `api/oauth.py`)

Google authorization-code + PKCE when env configured. Do not auto-link a password account solely by email (`oauth-link` redirect). Apple is stubbed until token exchange is complete.

## Rate limits & CSRF

- `auth/rate_limit.py` — Redis preferred, memory fallback  
- `auth/origin.py` — Origin/Referer check on cookie-authenticated state-changing requests; allows all hosts from comma-separated `FRONTEND_ORIGIN`  

## Account enumeration

Login / register / forgot-password return generic messages. Wrong email and wrong password share the same error text.

## Docs

See also `docs/authentication.md`, `docs/security.md`, `docs/privacy.md`.

## Change checklist

- Auth behavior change → update this file + `docs/authentication.md` + auth tests.  
- New sensitive action → require reauth.  
- Never trust client-supplied user ids.
