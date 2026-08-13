from __future__ import annotations

import pytest
from httpx import ASGITransport, AsyncClient
from sqlalchemy.ext.asyncio import AsyncSession, async_sessionmaker, create_async_engine

from app.auth.rate_limit import reset_limits
from app.database import Base, get_db
from app.main import app as fastapi_app
import app.models  # noqa: F401


@pytest.fixture
async def auth_client(tmp_path):
    reset_limits()
    engine = create_async_engine(f"sqlite+aiosqlite:///{tmp_path}/auth.db")
    async with engine.begin() as conn:
        await conn.run_sync(Base.metadata.create_all)
    factory = async_sessionmaker(engine, expire_on_commit=False, class_=AsyncSession)

    async def override():
        async with factory() as session:
            yield session

    fastapi_app.dependency_overrides[get_db] = override
    transport = ASGITransport(app=fastapi_app)
    async with AsyncClient(transport=transport, base_url="http://test") as client:
        yield client, factory
    fastapi_app.dependency_overrides.clear()
    await engine.dispose()
