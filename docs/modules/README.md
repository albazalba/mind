# Module documentation index

This folder is the **source of truth** for how each part of MIND works.

Cursor agents must:

1. Read the relevant module doc **before** changing code in that area.
2. Keep the doc accurate when behavior, routes, stack, or dependencies change.
3. Prefer these docs over guessing from memory.

## Modules

| Doc | Covers | Paths |
|---|---|---|
| [00-overview.md](./00-overview.md) | Product, stack, monorepo map | repo root |
| [01-frontend-pages.md](./01-frontend-pages.md) | Every Next.js route / page | `frontend/app/**` |
| [02-frontend-ui.md](./02-frontend-ui.md) | Components, features, lib, middleware | `frontend/{components,features,lib,hooks,content}` |
| [03-backend-api.md](./03-backend-api.md) | FastAPI routers and endpoints | `backend/app/api/**`, `main.py` |
| [04-backend-agents.md](./04-backend-agents.md) | Conversation pipeline, explain/thought, safety | `backend/app/{agents,safety,memory,neuroscience}` |
| [05-backend-auth.md](./05-backend-auth.md) | Auth, sessions, MFA, OAuth | `backend/app/auth/**`, `services/auth.py` |
| [06-backend-ai.md](./06-backend-ai.md) | LLM providers and router | `backend/app/ai/**`, `frontend/app/api/llm-proxy` |
| [07-backend-data.md](./07-backend-data.md) | Models, DB, retrieval, seed | `backend/app/{models,retrieval,database.py,seed*}` |
| [08-knowledge-prompts.md](./08-knowledge-prompts.md) | Curated knowledge + prompt library | `knowledge/**`, `prompts/**` |
| [09-tests.md](./09-tests.md) | Test layout and expectations | `tests/**` |

## Related narrative docs

- [../ARCHITECTURE.md](../ARCHITECTURE.md)
- [../authentication.md](../authentication.md)
- [../security.md](../security.md)
- [../privacy.md](../privacy.md)
- [../security-checklist.md](../security-checklist.md)
