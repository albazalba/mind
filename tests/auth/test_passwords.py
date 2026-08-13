from app.auth.passwords import PasswordService
from app.auth.rate_limit import allow
from app.auth.tokens import hash_token, new_token


def test_password_policy_prefers_length():
    service = PasswordService()
    assert service.validate_password("short")
    assert service.validate_password("a long enough passphrase") is None
    assert service.score("a long enough passphrase") >= 2


def test_argon2_hash_and_verify():
    service = PasswordService()
    hashed = service.hash_password("correct horse battery staple")
    assert hashed.startswith("$argon2")
    assert service.verify_password("correct horse battery staple", hashed)
    assert not service.verify_password("wrong password here", hashed)
    assert not service.verify_password("x", "deleted")


def test_token_hashes_are_not_raw():
    token = new_token()
    digest = hash_token(token)
    assert token not in digest
    assert len(digest) == 64
    assert hash_token(token) == digest


def test_rate_limit_blocks_after_limit():
    key = f"test:{new_token(8)}"
    assert allow(key, 2, 60)
    assert allow(key, 2, 60)
    assert not allow(key, 2, 60)
