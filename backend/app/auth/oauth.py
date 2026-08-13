from __future__ import annotations

import time
from dataclasses import dataclass
from urllib.parse import urlencode

import httpx

from app.auth.tokens import new_token
from app.config import get_settings

_STATES: dict[str, dict] = {}


@dataclass(frozen=True)
class OAuthIdentity:
    provider: str
    subject: str
    email: str | None
    email_verified: bool
    name: str | None


class OAuthProvider:
    name: str

    def configured(self) -> bool:
        return False

    def authorize_url(self, redirect_uri: str, state: str, code_challenge: str) -> str:
        raise NotImplementedError

    async def exchange(self, code: str, redirect_uri: str, code_verifier: str) -> OAuthIdentity:
        raise NotImplementedError


class GoogleProvider(OAuthProvider):
    name = "google"

    def configured(self) -> bool:
        settings = get_settings()
        return bool(settings.google_client_id and settings.google_client_secret)

    def authorize_url(self, redirect_uri: str, state: str, code_challenge: str) -> str:
        settings = get_settings()
        query = urlencode(
            {
                "client_id": settings.google_client_id,
                "redirect_uri": redirect_uri,
                "response_type": "code",
                "scope": "openid email profile",
                "state": state,
                "code_challenge": code_challenge,
                "code_challenge_method": "S256",
                "access_type": "online",
                "prompt": "select_account",
            }
        )
        return f"https://accounts.google.com/o/oauth2/v2/auth?{query}"

    async def exchange(self, code: str, redirect_uri: str, code_verifier: str) -> OAuthIdentity:
        settings = get_settings()
        async with httpx.AsyncClient(timeout=20.0, trust_env=False) as client:
            token = await client.post(
                "https://oauth2.googleapis.com/token",
                data={
                    "code": code,
                    "client_id": settings.google_client_id,
                    "client_secret": settings.google_client_secret,
                    "redirect_uri": redirect_uri,
                    "grant_type": "authorization_code",
                    "code_verifier": code_verifier,
                },
            )
            token.raise_for_status()
            access = token.json()["access_token"]
            userinfo = await client.get(
                "https://openidconnect.googleapis.com/v1/userinfo",
                headers={"Authorization": f"Bearer {access}"},
            )
            userinfo.raise_for_status()
            data = userinfo.json()
        return OAuthIdentity(
            provider="google",
            subject=str(data["sub"]),
            email=(data.get("email") or "").lower() or None,
            email_verified=bool(data.get("email_verified")),
            name=data.get("name"),
        )


class AppleProvider(OAuthProvider):
    name = "apple"

    def configured(self) -> bool:
        settings = get_settings()
        return bool(settings.apple_client_id and settings.apple_client_secret)

    def authorize_url(self, redirect_uri: str, state: str, code_challenge: str) -> str:
        settings = get_settings()
        query = urlencode(
            {
                "client_id": settings.apple_client_id,
                "redirect_uri": redirect_uri,
                "response_type": "code",
                "response_mode": "query",
                "scope": "name email",
                "state": state,
                "code_challenge": code_challenge,
                "code_challenge_method": "S256",
            }
        )
        return f"https://appleid.apple.com/auth/authorize?{query}"

    async def exchange(self, code: str, redirect_uri: str, code_verifier: str) -> OAuthIdentity:
        raise RuntimeError("Apple Sign In is configured in architecture; complete token exchange with your Apple client secret.")


PROVIDERS: dict[str, OAuthProvider] = {
    "google": GoogleProvider(),
    "apple": AppleProvider(),
}


def remember_state(provider: str, verifier: str) -> str:
    state = new_token(16)
    _STATES[state] = {"provider": provider, "verifier": verifier, "exp": time.time() + 600}
    return state


def take_state(state: str, provider: str) -> str | None:
    row = _STATES.pop(state, None)
    if not row or row["provider"] != provider or row["exp"] < time.time():
        return None
    return row["verifier"]


def available_providers() -> list[str]:
    return [name for name, provider in PROVIDERS.items() if provider.configured()]
