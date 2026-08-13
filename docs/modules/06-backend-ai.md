# Backend AI / LLM

**Paths:** `backend/app/ai/**`, `frontend/app/api/llm-proxy/route.ts`  
**Stack:** httpx OpenAI-compatible chat completions; provider auto-detect  
**Depends on:** `config` env keys (`GROQ_API_KEY`, etc.)

## Provider order (`providers.py`)

When `LLM_PROVIDER=auto`:

1. Groq (Llama 3.3 70B)  
2. Gemini  
3. DeepSeek  
4. OpenRouter  
5. OpenAI  
6. Local Ollama `:11434`  
7. None → offline composer in agents  

## Router (`router.py`)

`LLMRouter` picks task models (safety / conversation / reasoning / research). Sandboxed backend may fail DNS to Groq; then it can retry via Next `llm-proxy` (localhost Host check).

## Parse helpers (`parse.py`)

- Extract JSON from model output  
- Filter citations missing DOI/PMID  
- Detect stock / template replies so the pipeline can retry  

## Rules

- Prefer fact-only packets to the LLM; do not paste canned section templates as “analysis”.  
- Never invent citations or papers.  
- Do not log full conversation content (`LOG_CONVERSATION_CONTENT=false` by default).  
- Do not print API keys.

## Change checklist

- New provider → `providers.py` + `.env.example` + this doc.  
- Prompt changes → `prompts/**` + `08-knowledge-prompts.md`.  
- Proxy behavior → keep Host restriction on llm-proxy.
