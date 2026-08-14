"""Security tests for feature endpoints and production configuration."""

from __future__ import annotations

from uuid import uuid4

from app.config import Settings, assert_production_secrets

PASSWORD = "correct horse battery"


async def _register(client, email: str, password: str = PASSWORD):
    return await client.post(
        "/api/auth/register",
        json={"email": email, "password": password, "display_name": "Ada", "confirm_password": password},
    )


async def test_explain_brain_safety_blocks_crisis(auth_client):
    client, _ = auth_client
    email = f"safe-{uuid4().hex[:8]}@example.com"
    assert (await _register(client, email)).status_code == 200
    response = await client.post(
        "/api/explain-brain",
        json={"experience": "I want to kill myself tonight and I have a plan."},
    )
    assert response.status_code == 200
    data = response.json()
    assert data["topic"] == "safety"
    assert data["nodes"][0]["id"] == "safety"
    assert "988" in data["nodes"][0]["body"] or "crisis" in data["nodes"][0]["body"].lower()


async def test_thought_explorer_safety_blocks_crisis(auth_client):
    client, _ = auth_client
    email = f"safe2-{uuid4().hex[:8]}@example.com"
    assert (await _register(client, email)).status_code == 200
    response = await client.post(
        "/api/thought-explorer",
        json={"thought": "I want to end my life and I have the pills ready."},
    )
    assert response.status_code == 200
    data = response.json()
    assert "crisis" in data["interpretation"].lower() or "988" in data["interpretation"]


def test_production_secret_validation_rejects_defaults():
    settings = Settings(
        app_env="production",
        app_secret_key="dev-secret-change",
        jwt_secret="dev-jwt-change",
        database_url="postgresql+asyncpg://mind:mind@localhost:5432/mind",
    )
    try:
        assert_production_secrets(settings)
        raise AssertionError("expected RuntimeError")
    except RuntimeError as exc:
        assert "APP_SECRET_KEY" in str(exc)
