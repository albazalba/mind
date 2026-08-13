# Backend agents & safety

**Paths:** `backend/app/agents/**`, `safety/**`, `memory/**`, `neuroscience/**`  
**Stack:** Python modules + optional LLM via `ai.router`; offline composer fallback  
**Depends on:** `retrieval`, `ai`, `services.prompts`, `models`, `neuroscience.accuracy`

## Conversation pipeline (`agents/pipeline.py`)

Orchestrates a user message into a structured reply:

1. Safety pre-check  
2. Intent (`intent.py`) — including greeting short-circuit  
3. Context (`context.py`)  
4. Patterns (`patterns.py`)  
5. Knowledge + research retrieval  
6. Reasoners (`reasoners.py`) — psychology + neuroscience  
7. Interventions (`interventions.py`)  
8. Composer (`composer.py`) — fact-only LLM packet when LLM available; filters citations without DOI/PMID  
9. Safety post-check  

Streaming (`POST .../messages/stream`): emits progress `status` events during steps above, then reveals the **already safety-checked** markdown as `delta` chunks, then a final `done` event with the saved message + sidebar. Partial unsafe text is never streamed.

Do **not** feed stock template sections into the LLM as if they were analysis. Prefer fact packets; detect stock phrases and retry when needed.

## Feature agents

| Module | API | Role |
|---|---|---|
| `explain_brain.py` | `POST /api/explain-brain` | Causal brain-loop chain |
| `thought_explorer.py` | `POST /api/thought-explorer` | Separate thought vs situation |

## Safety (`safety/engine.py`)

Non-overridable gate. Crisis / high-risk content can block or replace the reply. Crisis resources must remain available. Never disable for convenience.

## Memory (`memory/store.py`)

Long-term **user** memory only. Never merge into the scientific knowledge index.

## Neuroscience accuracy (`neuroscience/accuracy.py`)

Myth / overclaim correction layer used by the pipeline.

## Psychology package

`psychology/frameworks.py` is a placeholder note; framework seed data lives in `seed_data.py`.

## Change checklist

- Pipeline step change → update this doc and prompts under `prompts/` if prompts changed.
- New agent → wire through `api/features.py` or conversations; keep safety gate.
- Never invent citations.
