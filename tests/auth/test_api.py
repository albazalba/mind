from __future__ import annotations

import re
from uuid import uuid4

from sqlalchemy import select

from app.auth.emails import recent_outbox
from app.models import User

PASSWORD = "correct horse battery"


def _token_from_mail(subject_part: str) -> str:
    for row in recent_outbox(20):
        if subject_part.lower() in row["subject"].lower():
            match = re.search(r"token=([A-Za-z0-9_\-]+)", row["text"])
            if match:
                return match.group(1)
    raise AssertionError(f"no mail containing {subject_part}")


async def _register(client, email: str, password: str = PASSWORD):
    return await client.post(
        "/api/auth/register",
        json={"email": email, "password": password, "display_name": "Ada", "confirm_password": password},
    )


async def test_register_login_me_logout(auth_client):
    client, _ = auth_client
    email = f"ada-{uuid4().hex[:8]}@example.com"
    created = await _register(client, email)
    assert created.status_code == 200
    assert created.json()["message"].startswith("If this email")
    assert "user" not in created.json()
    me = await client.get("/api/auth/me")
    assert me.status_code == 200
    assert me.json()["email"] == email
    assert "password" not in me.text.lower()
    assert await client.post("/api/auth/logout")
    denied = await client.get("/api/auth/me")
    assert denied.status_code == 401


async def test_register_does_not_enumerate(auth_client):
    client, _ = auth_client
    email = f"same-{uuid4().hex[:8]}@example.com"
    first = await _register(client, email)
    await client.post("/api/auth/logout")
    second = await _register(client, email)
    assert first.status_code == second.status_code == 200
    assert first.json()["message"] == second.json()["message"]


async def test_login_errors_are_generic(auth_client):
    client, _ = auth_client
    missing = await client.post(
        "/api/auth/login",
        json={"email": f"missing-{uuid4().hex[:8]}@example.com", "password": PASSWORD},
    )
    email = f"known-{uuid4().hex[:8]}@example.com"
    await _register(client, email)
    await client.post("/api/auth/logout")
    wrong = await client.post("/api/auth/login", json={"email": email, "password": "definitely wrong passphrase"})
    assert missing.status_code == wrong.status_code == 401
    assert missing.json()["detail"] == wrong.json()["detail"] == "Invalid email or password."


async def test_verify_email_and_token_reuse(auth_client):
    client, _ = auth_client
    email = f"verify-{uuid4().hex[:8]}@example.com"
    await _register(client, email)
    token = _token_from_mail("Verify your email")
    ok = await client.post("/api/auth/verify-email", json={"token": token})
    assert ok.status_code == 200
    assert ok.json()["email_verified"] is True
    reused = await client.post("/api/auth/verify-email", json={"token": token})
    assert reused.status_code == 400


async def test_password_reset_revokes_old_session(auth_client):
    client, factory = auth_client
    email = f"reset-{uuid4().hex[:8]}@example.com"
    await _register(client, email)
    old = await client.get("/api/auth/me")
    assert old.status_code == 200
    forgot = await client.post("/api/auth/forgot-password", json={"email": email})
    unknown = await client.post("/api/auth/forgot-password", json={"email": f"nope-{uuid4().hex[:8]}@example.com"})
    assert forgot.json()["message"] == unknown.json()["message"]
    token = _token_from_mail("Reset your password")
    reset = await client.post("/api/auth/reset-password", json={"token": token, "password": "new long passphrase"})
    assert reset.status_code == 200
    reused = await client.post("/api/auth/reset-password", json={"token": token, "password": "another long passphrase"})
    assert reused.status_code == 400
    denied = await client.post("/api/auth/login", json={"email": email, "password": PASSWORD})
    assert denied.status_code == 401
    fresh = await client.post("/api/auth/login", json={"email": email, "password": "new long passphrase"})
    assert fresh.status_code == 200


async def test_unauthenticated_api_is_401(auth_client):
    client, _ = auth_client
    response = await client.get("/api/conversations")
    assert response.status_code == 401


async def test_idor_conversation(auth_client):
    client, _ = auth_client
    email_a = f"a-{uuid4().hex[:8]}@example.com"
    email_b = f"b-{uuid4().hex[:8]}@example.com"
    await _register(client, email_a)
    created = await client.post("/api/conversations", json={"title": "private"})
    convo_id = created.json()["id"]
    await client.post("/api/auth/logout")
    await _register(client, email_b)
    stolen = await client.get(f"/api/conversations/{convo_id}")
    assert stolen.status_code == 404
    listed = await client.get("/api/conversations")
    assert listed.json() == []


async def test_admin_forbidden_for_second_user(auth_client):
    client, _ = auth_client
    await _register(client, f"admin-{uuid4().hex[:8]}@example.com")
    await client.post("/api/auth/logout")
    await _register(client, f"user-{uuid4().hex[:8]}@example.com")
    response = await client.get("/api/admin/overview")
    assert response.status_code == 403


async def test_csrf_origin_rejected(auth_client):
    client, _ = auth_client
    await _register(client, f"csrf-{uuid4().hex[:8]}@example.com")
    response = await client.post("/api/auth/logout", headers={"Origin": "https://evil.example"})
    assert response.status_code == 403


async def test_sql_injection_email_rejected(auth_client):
    client, _ = auth_client
    response = await client.post(
        "/api/auth/login",
        json={"email": "' OR 1=1 --@x.com", "password": PASSWORD},
    )
    assert response.status_code == 422


async def test_security_headers(auth_client):
    client, _ = auth_client
    response = await client.get("/api/health")
    assert response.headers["x-content-type-options"] == "nosniff"
    assert response.headers["x-frame-options"] == "DENY"


async def test_oauth_unconfigured(auth_client):
    client, _ = auth_client
    response = await client.get("/api/auth/oauth/google/start")
    assert response.status_code == 404
    providers = await client.get("/api/auth/providers")
    assert providers.json()["providers"] == []


async def test_suspended_user_cannot_use_api(auth_client):
    client, factory = auth_client
    email = f"stop-{uuid4().hex[:8]}@example.com"
    await _register(client, email)
    async with factory() as db:
        user = await db.scalar(select(User).where(User.email == email))
        user.status = "suspended"
        await db.commit()
    denied = await client.get("/api/auth/me")
    assert denied.status_code == 403
    login = await client.post("/api/auth/login", json={"email": email, "password": PASSWORD})
    assert login.status_code == 403
