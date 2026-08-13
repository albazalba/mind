# Backend data layer

**Paths:** `backend/app/models/**`, `retrieval/**`, `database.py`, `db_types.py`, `seed.py`, `seed_data.py`, `alembic/**`  
**Stack:** SQLAlchemy 2 async, asyncpg / aiosqlite, Alembic, optional pgvector  
**Depends on:** Postgres in production; SQLite fallback if Postgres unreachable in development

## Database (`database.py`)

- Resolves `DATABASE_URL`; falls back to `backend/data/mind.db` when Postgres is down in `development`  
- `SessionLocal` async session factory  
- Startup: `Base.metadata.create_all` + `auth.schema.ensure_auth_schema` (ALTER ADD missing columns)

## Model groups

| File | Domain |
|---|---|
| `models/user.py` | Users, sessions, conversations, messages, state, memories, insights, experiments, saved concepts, safety events |
| `models/auth.py` | AuthToken, OAuthAccount, MFAFactor, RecoveryCode, SecurityEvent |
| `models/knowledge.py` | Concepts, relations, frameworks, papers, chunks, evidence, accuracy rules |
| `models/platform.py` | Prompt versions, AI traces, eval runs |

User psychological data and scientific library data stay separate.

## Retrieval

| Module | Role |
|---|---|
| `retrieval/knowledge.py` | Concept / knowledge graph retrieval for pipeline + research |
| `retrieval/research.py` | Local papers + optional live PubMed (label live as unreviewed) |

## Seed

`seed_data.py` holds CONCEPTS, FRAMEWORKS, PAPERS, ACCURACY_RULES. Run `python -m app.seed`. Papers without DOI/PMID must not be shown as citations.

## Migrations

- `alembic/versions/001_initial.py`  
- `002_auth_security.py` — also covered by `create_all` + `ensure_auth_schema` for local boot  

## Change checklist

- New table/column → model + migration (or ensure_auth_schema for auth columns) + this doc.  
- New retrieval behavior → update this doc and agent docs if pipeline consumers change.  
- Parameterized queries only; no string-concat SQL.
