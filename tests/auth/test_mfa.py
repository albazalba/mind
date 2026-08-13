from app.auth.mfa import encrypt_totp, new_recovery_codes, new_totp_secret, recovery_matches, verify_totp
import pyotp


def test_totp_roundtrip():
    secret = new_totp_secret()
    encrypted = encrypt_totp(secret)
    assert secret not in encrypted
    code = pyotp.TOTP(secret).now()
    assert verify_totp(encrypted, code)
    assert not verify_totp(encrypted, "000000")


def test_recovery_codes_are_hashed():
    pairs = new_recovery_codes(2)
    raw, hashed = pairs[0]
    assert raw not in hashed
    assert recovery_matches(raw, hashed)
    assert recovery_matches(raw.upper(), hashed)
    assert not recovery_matches("0000-0000-0000", hashed)
