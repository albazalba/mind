from __future__ import annotations

from functools import lru_cache
from pathlib import Path

from pydantic_settings import BaseSettings, SettingsConfigDict


ROOT = Path(__file__).resolve().parents[2]


class Settings(BaseSettings):
    model_config = SettingsConfigDict(
        env_file=(ROOT / ".env", Path(__file__).resolve().parents[1] / ".env"),
        extra="ignore",
    )

    app_name: str = "MIND"
    app_env: str = "development"
    app_secret_key: str = "dev-secret-change"
    frontend_origin: str = "http://localhost:3000"
    backend_origin: str = "http://localhost:8000"
    cookie_secure: bool = False
    cookie_samesite: str = "lax"

    database_url: str = "postgresql+asyncpg://mind:mind@localhost:5432/mind"
    database_url_sync: str = "postgresql://mind:mind@localhost:5432/mind"

    redis_url: str = "redis://localhost:6379/0"

    jwt_secret: str = "dev-jwt-change"
    jwt_expire_minutes: int = 60 * 24 * 7
    admin_email: str = ""
    auth_secret: str = ""
    session_secret: str = ""
    encryption_key: str = ""
    session_days: int = 14
    reauth_minutes: int = 10
    auth_require_verified: bool | None = None
    email_from: str = "MIND <noreply@localhost>"
    email_provider_api_key: str = ""
    smtp_url: str = ""
    google_client_id: str = ""
    google_client_secret: str = ""
    apple_client_id: str = ""
    apple_client_secret: str = ""

    llm_provider: str = "auto"
    llm_base_url: str = "https://api.openai.com/v1"
    llm_api_key: str = ""
    openai_api_key: str = ""
    groq_api_key: str = ""
    gemini_api_key: str = ""
    google_api_key: str = ""
    deepseek_api_key: str = ""
    openrouter_api_key: str = ""
    safety_model: str = "gpt-4o-mini"
    conversation_model: str = "gpt-4o-mini"
    reasoning_model: str = "gpt-4o-mini"
    research_model: str = "gpt-4o-mini"
    embedding_model: str = "text-embedding-3-small"

    ncbi_api_key: str = ""
    ncbi_email: str = "research@localhost"
    semantic_scholar_api_key: str = ""

    log_conversation_content: bool = False

    @property
    def prompts_dir(self) -> Path:
        return ROOT / "prompts"

    @property
    def knowledge_dir(self) -> Path:
        return ROOT / "knowledge"

    @property
    def frontend_origins(self) -> list[str]:
        """Comma-separated FRONTEND_ORIGIN values (production + previews)."""
        parts = [p.strip() for p in self.frontend_origin.split(",") if p.strip()]
        return parts or ["http://localhost:3000"]

    @property
    def signing_secret(self) -> str:
        return self.auth_secret or self.session_secret or self.jwt_secret or self.app_secret_key

    @property
    def require_verified(self) -> bool:
        if self.auth_require_verified is not None:
            return self.auth_require_verified
        return self.app_env == "production"

    @property
    def llm_configured(self) -> bool:
        return bool(
            self.llm_api_key
            or self.openai_api_key
            or self.groq_api_key
            or self.gemini_api_key
            or self.google_api_key
            or self.deepseek_api_key
            or self.openrouter_api_key
        )


@lru_cache
def get_settings() -> Settings:
    return Settings()


_INSECURE_SECRET_MARKERS = frozenset(
    {
        "dev-secret-change",
        "dev-jwt-change",
        "change-me-to-a-long-random-string",
        "change-me-jwt-secret",
        "change-me-auth-secret",
        "change-me-session-secret",
        "change-me-encryption-key",
    }
)


def assert_production_secrets(settings: Settings) -> None:
    """Fail fast when production would run with documented dev defaults."""
    if settings.app_env != "production":
        return
    problems: list[str] = []
    if not settings.app_secret_key or settings.app_secret_key in _INSECURE_SECRET_MARKERS:
        problems.append("APP_SECRET_KEY")
    if not settings.jwt_secret or settings.jwt_secret in _INSECURE_SECRET_MARKERS:
        problems.append("JWT_SECRET")
    signing = settings.signing_secret
    if not signing or signing in _INSECURE_SECRET_MARKERS:
        problems.append("AUTH_SECRET or SESSION_SECRET")
    if settings.encryption_key in _INSECURE_SECRET_MARKERS:
        problems.append("ENCRYPTION_KEY")
    if "mind:mind@" in settings.database_url:
        problems.append("DATABASE_URL (dev credentials)")
    if problems:
        joined = ", ".join(problems)
        raise RuntimeError(
            f"Production misconfiguration: replace insecure defaults for {joined}. "
            "See docs/security.md and docs/security-audit.md."
        )
