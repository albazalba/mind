from __future__ import annotations

from contextlib import asynccontextmanager

from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware
from sqlalchemy import func, select

from app.api.admin import router as admin_router
from app.api.auth import router as auth_router
from app.api.conversations import router as conversations_router
from app.api.features import router as features_router
from app.api.oauth import router as oauth_router
from app.api.privacy import router as privacy_router
from app.api.research import router as research_router
from app.api.security import router as security_router
from app.auth.origin import OriginGuardMiddleware, SecurityHeadersMiddleware
from app.auth.schema import ensure_auth_schema
from app.config import assert_production_secrets, get_settings
from app.database import DATABASE_URL, USING_SQLITE, Base, SessionLocal, engine
from app.logging import configure_logging
from app.models import Concept


@asynccontextmanager
async def lifespan(_: FastAPI):
    configure_logging()
    assert_production_secrets(get_settings())
    async with engine.begin() as conn:
        await conn.run_sync(Base.metadata.create_all)
        await ensure_auth_schema(conn)
    async with SessionLocal() as db:
        count = await db.scalar(select(func.count()).select_from(Concept))
        if not count:
            from app.seed import run

            await run()
    yield


settings = get_settings()
app = FastAPI(title="MIND API", version="0.1.0", lifespan=lifespan)

app.add_middleware(SecurityHeadersMiddleware)
app.add_middleware(OriginGuardMiddleware)
_cors_origins = list(dict.fromkeys([*settings.frontend_origins, "http://localhost:3000"]))
app.add_middleware(
    CORSMiddleware,
    allow_origins=_cors_origins,
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

app.include_router(auth_router, prefix="/api")
app.include_router(security_router, prefix="/api")
app.include_router(oauth_router, prefix="/api")
app.include_router(conversations_router, prefix="/api")
app.include_router(research_router, prefix="/api")
app.include_router(features_router, prefix="/api")
app.include_router(privacy_router, prefix="/api")
app.include_router(admin_router, prefix="/api")


@app.get("/api/health")
async def health():
    if settings.app_env == "production":
        return {"ok": True}
    from app.ai.providers import resolve_provider

    provider = resolve_provider()
    return {
        "ok": True,
        "env": settings.app_env,
        "llm": provider is not None,
        "llm_provider": provider.name if provider else None,
        "llm_model": provider.reasoning_model if provider else None,
        "name": settings.app_name,
        "database": "sqlite" if USING_SQLITE else "postgresql",
        "database_url": DATABASE_URL.split("://")[0],
    }
