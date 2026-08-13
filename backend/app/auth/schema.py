from __future__ import annotations

from sqlalchemy import text
from sqlalchemy.ext.asyncio import AsyncConnection

from app.database import USING_SQLITE

USER_COLUMNS = (
    ("status", "VARCHAR(32) DEFAULT 'active'"),
    ("email_verified_at", "TIMESTAMPTZ"),
    ("last_login_at", "TIMESTAMPTZ"),
    ("password_changed_at", "TIMESTAMPTZ"),
    ("updated_at", "TIMESTAMPTZ"),
)

SESSION_COLUMNS = (
    ("token_hash", "VARCHAR(64) DEFAULT ''"),
    ("last_used_at", "TIMESTAMPTZ"),
    ("reauth_at", "TIMESTAMPTZ"),
    ("ip_address", "VARCHAR(64)"),
    ("user_agent", "VARCHAR(300)"),
)


def _add_sql(table: str, column: str, ddl: str) -> str:
    if USING_SQLITE:
        sqlite_ddl = ddl.replace("TIMESTAMPTZ", "DATETIME").replace("VARCHAR", "VARCHAR")
        return f"ALTER TABLE {table} ADD COLUMN {column} {sqlite_ddl}"
    return f"ALTER TABLE {table} ADD COLUMN IF NOT EXISTS {column} {ddl}"


async def ensure_auth_schema(conn: AsyncConnection) -> None:
    for column, ddl in USER_COLUMNS:
        try:
            await conn.execute(text(_add_sql("users", column, ddl)))
        except Exception:
            pass
    for column, ddl in SESSION_COLUMNS:
        try:
            await conn.execute(text(_add_sql("user_sessions", column, ddl)))
        except Exception:
            pass
    try:
        await conn.execute(
            text(
                "UPDATE users SET email_verified_at = COALESCE(email_verified_at, created_at), "
                "status = COALESCE(NULLIF(status, ''), 'active') "
                "WHERE deleted_at IS NULL"
            )
        )
    except Exception:
        pass
    try:
        await conn.execute(text("DELETE FROM user_sessions WHERE token_hash IS NULL OR token_hash = ''"))
    except Exception:
        pass
