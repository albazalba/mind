from __future__ import annotations

import hashlib
import hmac
import secrets

from app.config import get_settings


def new_token(nbytes: int = 32) -> str:
    return secrets.token_urlsafe(nbytes)


def hash_token(token: str) -> str:
    secret = get_settings().signing_secret.encode("utf-8")
    return hmac.new(secret, token.encode("utf-8"), hashlib.sha256).hexdigest()


def digest_equals(left: str, right: str) -> bool:
    return hmac.compare_digest(left, right)
