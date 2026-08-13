#!/usr/bin/env bash
# Generate production secrets for Render / .env (never commit the output).
set -euo pipefail

gen() {
  python3 -c 'import secrets; print(secrets.token_urlsafe(48))'
}

cat <<EOF
# Paste into Render env vars (or a local production .env — do not commit)
APP_SECRET_KEY=$(gen)
AUTH_SECRET=$(gen)
SESSION_SECRET=$(gen)
ENCRYPTION_KEY=$(gen)
JWT_SECRET=$(gen)
EOF
