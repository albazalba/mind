# Tests

**Path:** `tests/**`  
**Stack:** pytest, pytest-asyncio, httpx ASGI client, aiosqlite  
**Config:** root `pytest.ini` (`pythonpath = backend`, `testpaths = tests`)

## Suites

| Path | Covers |
|---|---|
| `tests/auth/` | Passwords/tokens, MFA crypto, authorization helpers, API flows (register/login/reset/IDOR/CSRF/enumeration), feature safety gate |
| `tests/ai/` | Parse/JSON, eval cases, citation filtering |
| `tests/psychology/` | Intent, patterns, explain/thought heuristics |
| `tests/research/` | Seed papers have DOI/PMID; composer drops uncited |
| `tests/safety/` | SafetyEngine levels / crisis blocking |

Auth API tests override DB with temp SQLite via `tests/auth/conftest.py` and use `app.main:app` as `fastapi_app`.

## Commands

```bash
# from repo root
backend/.venv/bin/python -m pytest tests -q

# frontend
cd frontend && npx tsc --noEmit && npm run lint && npm run build
```

`frontend/content/knowledge/index.ts` throws at import if titles, URLs, or related links are duplicate/broken. `next build` therefore validates the SEO catalog.

## Change checklist

- Auth/security change → extend `tests/auth`.  
- Pipeline / citation change → `tests/ai` or `tests/research`.  
- Safety change → `tests/safety`.  
- Do not weaken tests to hide regressions.
