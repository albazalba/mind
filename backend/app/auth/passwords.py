from __future__ import annotations

from passlib.context import CryptContext

_CONTEXT = CryptContext(schemes=["argon2", "bcrypt"], deprecated="auto")

MIN_LENGTH = 12
MAX_LENGTH = 128


class PasswordService:
    def validate_password(self, password: str) -> str | None:
        if len(password) < MIN_LENGTH:
            return f"Use at least {MIN_LENGTH} characters. A passphrase is stronger than a short complex password."
        if len(password) > MAX_LENGTH:
            return f"Passwords may be at most {MAX_LENGTH} characters."
        if password.strip() == "":
            return "Password cannot be only whitespace."
        return None

    def hash_password(self, password: str) -> str:
        return _CONTEXT.hash(password)

    def verify_password(self, password: str, password_hash: str) -> bool:
        if not password_hash or password_hash == "deleted":
            return False
        try:
            return _CONTEXT.verify(password, password_hash)
        except (ValueError, TypeError):
            return False

    def needs_rehash(self, password_hash: str) -> bool:
        try:
            return _CONTEXT.needs_update(password_hash)
        except (ValueError, TypeError):
            return True

    def score(self, password: str) -> int:
        length = len(password)
        if length >= 20:
            return 4
        if length >= 16:
            return 3
        if length >= 12:
            return 2
        if length >= 8:
            return 1
        return 0


passwords = PasswordService()
