# Security checklist

- [ ] Secrets are unique and not the documented defaults
- [ ] `COOKIE_SECURE=true` behind HTTPS
- [ ] `APP_ENV=production` so email verification is required
- [ ] Transactional email configured
- [ ] Redis reachable for auth rate limits
- [ ] Google/Apple redirect URIs are exact and HTTPS
- [ ] First admin is intentional (`ADMIN_EMAIL`) after bootstrap
- [ ] `/app` and `/admin` require a session cookie
- [ ] User A cannot read User B conversations
- [ ] Login/register/forgot do not disclose whether an email exists
- [ ] Password reset invalidates other sessions
- [ ] Logout revokes the server session
- [ ] Export and delete require re-authentication
- [ ] Conversation bodies are absent from logs and email
- [ ] MFA secrets encrypted; recovery codes hashed
- [ ] Security headers present on the API
- [ ] Auth tests passing
