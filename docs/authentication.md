# Authentication

MIND treats conversations as sensitive. Authentication is a server-side session layer, not a cosmetic login page.

## Architecture

```
Browser
  → Next.js (cookie + route guard)
  → FastAPI
  → Session lookup (hashed opaque token)
  → Account status + authorization
  → Application API
  → User-scoped data
```

Authentication answers *who is this?*  
Authorization answers *may this principal touch this resource?*

## Current stack

- Email + password (Argon2id, bcrypt accepted then rehashed)
- HttpOnly `mind_session` cookie, `SameSite=Lax`, `Secure` in production
- Server-side sessions in `user_sessions` (token stored as HMAC-SHA256)
- Legacy JWTs still accepted once, then replaced on the next login/reauth
- Email verification, password reset, email change
- Google OAuth (authorization code + PKCE) when `GOOGLE_CLIENT_*` is set
- Apple OAuth is wired as a provider module; complete the token exchange before enabling
- TOTP MFA + hashed recovery codes
- Re-authentication for password, email, sessions, export, and deletion

## Session lifecycle

1. Login / register / OAuth / password reset creates a session row and sets the cookie.
2. Each request loads the session by token hash, checks expiry and revocation, updates `last_used_at`.
3. Logout revokes that row, then clears the cookie.
4. Password reset and “sign out everywhere” revoke all rows.
5. Sensitive actions require a fresh `reauth_at` (default 10 minutes).

## Password reset

Always returns the same message. Tokens are random, hashed, single-use, and expire in 30 minutes. Success rotates the password and revokes every session.

## Environment

See `.env.example`. In development, verification is not required to use `/app`. In production, set `AUTH_REQUIRE_VERIFIED=true` (the default when `APP_ENV=production`) and configure `EMAIL_*` / SMTP.

Development mail is written to `backend/data/mail.log` and `GET /api/auth/dev/outbox`.
