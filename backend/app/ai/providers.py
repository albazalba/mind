from __future__ import annotations

import time
from dataclasses import dataclass

import httpx

from app.config import get_settings

_CACHE: tuple[float, "Provider | None"] | None = None
_CACHE_TTL = 45.0


@dataclass(frozen=True)
class Provider:
    name: str
    base_url: str
    api_key: str
    conversation_model: str
    reasoning_model: str
    research_model: str
    safety_model: str
    json_mode: bool
    timeout: float


GROQ = lambda key: Provider(
    name="groq",
    base_url="https://api.groq.com/openai/v1",
    api_key=key,
    conversation_model="llama-3.3-70b-versatile",
    reasoning_model="llama-3.3-70b-versatile",
    research_model="llama-3.3-70b-versatile",
    safety_model="llama-3.1-8b-instant",
    json_mode=True,
    timeout=45.0,
)

GEMINI = lambda key: Provider(
    name="gemini",
    base_url="https://generativelanguage.googleapis.com/v1beta/openai",
    api_key=key,
    conversation_model="gemini-2.5-flash",
    reasoning_model="gemini-2.5-flash",
    research_model="gemini-2.5-flash",
    safety_model="gemini-2.5-flash",
    json_mode=True,
    timeout=60.0,
)

DEEPSEEK = lambda key: Provider(
    name="deepseek",
    base_url="https://api.deepseek.com",
    api_key=key,
    conversation_model="deepseek-chat",
    reasoning_model="deepseek-chat",
    research_model="deepseek-chat",
    safety_model="deepseek-chat",
    json_mode=True,
    timeout=60.0,
)

OPENROUTER = lambda key: Provider(
    name="openrouter",
    base_url="https://openrouter.ai/api/v1",
    api_key=key,
    conversation_model="meta-llama/llama-3.3-70b-instruct",
    reasoning_model="meta-llama/llama-3.3-70b-instruct",
    research_model="meta-llama/llama-3.3-70b-instruct",
    safety_model="meta-llama/llama-3.3-70b-instruct",
    json_mode=True,
    timeout=60.0,
)


def _openai(key: str, base: str, conversation: str, reasoning: str) -> Provider:
    return Provider(
        name="openai",
        base_url=base.rstrip("/"),
        api_key=key,
        conversation_model=conversation or "gpt-4o-mini",
        reasoning_model=reasoning or "gpt-4o-mini",
        research_model=reasoning or "gpt-4o-mini",
        safety_model=conversation or "gpt-4o-mini",
        json_mode=True,
        timeout=60.0,
    )


def _ollama_models() -> list[str]:
    try:
        response = httpx.get("http://127.0.0.1:11434/api/tags", timeout=0.6, trust_env=False)
        response.raise_for_status()
        return [row.get("name", "") for row in response.json().get("models", [])]
    except Exception:  # noqa: BLE001
        return []


def _pick_ollama_model(available: list[str]) -> str | None:
    if not available:
        return None
    preferred = (
        "llama3.1:8b",
        "llama3.1:latest",
        "llama3.1",
        "llama3.3",
        "qwen2.5:7b",
        "qwen2.5",
        "mistral",
        "llama3.2:latest",
        "llama3.2",
        "llama3",
    )
    names = set(available)
    for candidate in preferred:
        if candidate in names:
            return candidate
        for name in available:
            if name.startswith(candidate):
                return name
    return available[0]


def _clean(value: str | None) -> str:
    return (value or "").strip()


def is_compact_model(provider: Provider | None) -> bool:
    if not provider or provider.name != "ollama":
        return False
    model = provider.reasoning_model.lower()
    return any(token in model for token in ("1b", "3b", "3.2", "tiny", "phi3", "gemma2:2b"))


def _from_name(name: str, settings) -> Provider | None:
    name = name.strip().lower()
    if name == "groq" and _clean(settings.groq_api_key):
        return GROQ(_clean(settings.groq_api_key))
    gemini = _clean(settings.gemini_api_key) or _clean(settings.google_api_key)
    if name == "gemini" and gemini:
        return GEMINI(gemini)
    if name == "deepseek" and _clean(settings.deepseek_api_key):
        return DEEPSEEK(_clean(settings.deepseek_api_key))
    if name == "openrouter" and _clean(settings.openrouter_api_key):
        return OPENROUTER(_clean(settings.openrouter_api_key))
    openai_key = _clean(settings.openai_api_key) or _clean(settings.llm_api_key)
    if name == "openai" and openai_key:
        return _openai(
            openai_key,
            settings.llm_base_url or "https://api.openai.com/v1",
            settings.conversation_model,
            settings.reasoning_model,
        )
    if name == "ollama":
        model = _pick_ollama_model(_ollama_models())
        if not model:
            return None
        return Provider(
            name="ollama",
            base_url="http://127.0.0.1:11434/v1",
            api_key="ollama",
            conversation_model=model,
            reasoning_model=model,
            research_model=model,
            safety_model=model,
            json_mode=False,
            timeout=120.0,
        )
    return None


def resolve_provider(force: bool = False) -> Provider | None:
    global _CACHE
    now = time.monotonic()
    if not force and _CACHE and now - _CACHE[0] < _CACHE_TTL:
        return _CACHE[1]

    settings = get_settings()
    provider: Provider | None = None
    explicit = (settings.llm_provider or "auto").strip().lower()
    if explicit and explicit != "auto":
        provider = _from_name(explicit, settings)
    else:
        if _clean(settings.groq_api_key):
            provider = GROQ(_clean(settings.groq_api_key))
        elif _clean(settings.gemini_api_key) or _clean(settings.google_api_key):
            provider = GEMINI(_clean(settings.gemini_api_key) or _clean(settings.google_api_key))
        elif _clean(settings.deepseek_api_key):
            provider = DEEPSEEK(_clean(settings.deepseek_api_key))
        elif _clean(settings.openrouter_api_key):
            provider = OPENROUTER(_clean(settings.openrouter_api_key))
        elif _clean(settings.openai_api_key) or _clean(settings.llm_api_key):
            provider = _openai(
                _clean(settings.openai_api_key) or _clean(settings.llm_api_key),
                settings.llm_base_url or "https://api.openai.com/v1",
                settings.conversation_model,
                settings.reasoning_model,
            )
        else:
            provider = _from_name("ollama", settings)

    _CACHE = (now, provider)
    return provider
