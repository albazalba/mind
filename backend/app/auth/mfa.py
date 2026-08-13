from __future__ import annotations

import pyotp

from app.auth.crypto import decrypt_secret, encrypt_secret
from app.auth.tokens import hash_token, new_token


def new_totp_secret() -> str:
    return pyotp.random_base32()


def encrypt_totp(secret: str) -> str:
    return encrypt_secret(secret)


def totp_uri(secret: str, email: str) -> str:
    return pyotp.TOTP(secret).provisioning_uri(name=email, issuer_name="MIND")


def verify_totp(encrypted_secret: str, code: str) -> bool:
    secret = decrypt_secret(encrypted_secret)
    if not secret:
        return False
    return pyotp.TOTP(secret).verify(code.strip().replace(" ", ""), valid_window=1)


def new_recovery_codes(count: int = 8) -> list[tuple[str, str]]:
    pairs = []
    for _ in range(count):
        raw = new_token(8).replace("-", "")[:12].lower()
        pretty = f"{raw[:4]}-{raw[4:8]}-{raw[8:12]}"
        pairs.append((pretty, hash_token(pretty)))
    return pairs


def recovery_matches(code: str, code_hash: str) -> bool:
    return hash_token(code.strip().lower()) == code_hash
