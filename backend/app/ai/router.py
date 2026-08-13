from __future__ import annotations

import time
from typing import Any

import httpx
import structlog

from app.ai.providers import Provider, resolve_provider

log = structlog.get_logger("ai.router")

TASK_ATTR = {
    "safety": "safety_model",
    "conversation": "conversation_model",
    "reasoning": "reasoning_model",
    "research": "research_model",
}


class LLMRouter:
    """OpenAI-compatible client with automatic cheap-provider selection."""

    def provider(self) -> Provider | None:
        return resolve_provider()

    @property
    def available(self) -> bool:
        return self.provider() is not None

    def model_for(self, task: str, provider: Provider | None = None) -> str:
        chosen = provider or self.provider()
        if not chosen:
            return ""
        return getattr(chosen, TASK_ATTR.get(task, "conversation_model"))

    async def complete(
        self,
        task: str,
        messages: list[dict[str, str]],
        temperature: float = 0.35,
        max_tokens: int = 2200,
        json_mode: bool | None = None,
    ) -> str | None:
        provider = self.provider()
        if not provider:
            return None
        model = self.model_for(task, provider)
        started = time.perf_counter()
        payload: dict[str, Any] = {
            "model": model,
            "messages": messages,
            "temperature": temperature,
            "max_tokens": max_tokens,
        }
        if json_mode is None:
            json_mode = provider.json_mode
        if json_mode:
            payload["response_format"] = {"type": "json_object"}
        endpoints = [f"{provider.base_url.rstrip('/')}/chat/completions"]
        if provider.name == "groq":
            endpoints.append("http://127.0.0.1:3000/api/llm-proxy")
        last_error = ""
        async with httpx.AsyncClient(timeout=provider.timeout, trust_env=False) as client:
            for index, url in enumerate(endpoints):
                try:
                    response = await client.post(
                        url,
                        headers={
                            "Authorization": f"Bearer {provider.api_key}",
                            "Content-Type": "application/json",
                        },
                        json=payload,
                    )
                    if response.status_code >= 400 and json_mode:
                        payload.pop("response_format", None)
                        response = await client.post(
                            url,
                            headers={
                                "Authorization": f"Bearer {provider.api_key}",
                                "Content-Type": "application/json",
                            },
                            json=payload,
                        )
                    response.raise_for_status()
                    data: dict[str, Any] = response.json()
                    text = (data["choices"][0]["message"]["content"] or "").strip()
                    usage = data.get("usage") or {}
                    log.info(
                        "llm_complete",
                        provider=provider.name,
                        task=task,
                        model=model,
                        via="proxy" if index else "direct",
                        tokens_in=usage.get("prompt_tokens", 0),
                        tokens_out=usage.get("completion_tokens", 0),
                        latency_ms=int((time.perf_counter() - started) * 1000),
                    )
                    return text or None
                except Exception as exc:  # noqa: BLE001
                    last_error = str(exc)[:240]
                    if index < len(endpoints) - 1:
                        log.info("llm_retry_local_proxy", error=last_error)
                        continue
        log.warning(
            "llm_failed",
            provider=provider.name,
            task=task,
            model=model,
            error=last_error,
        )
        return None
