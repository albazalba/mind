# Knowledge & prompts

**Paths:** `knowledge/**`, `prompts/**`  
**Stack:** Markdown libraries loaded at runtime via `Settings.prompts_dir` / `knowledge_dir`  
**Consumed by:** `services.prompts.load_prompt`, agents, safety, research synthesis

## Knowledge (`knowledge/`)

Folder READMEs document domains. **Canonical seed content is `backend/app/seed_data.py`**, not loose files in these folders (yet).

| Path | Intent |
|---|---|
| `knowledge/neuroscience/README.md` | Neuroscience domain notes; no papers without DOI/PMID |
| `knowledge/psychology/README.md` | Constructs / frameworks |
| `knowledge/research/README.md` | Trusted papers need DOI/PMID + approved review status |

## Prompts (`prompts/`)

| Path | Used for |
|---|---|
| `conversation/system.md` | Conversation system voice |
| `response/analyze.md`, `json.md`, `composer.md` | Analysis / structured output / compose |
| `psychology/reasoner.md` | Psychology reasoner |
| `neuroscience/reasoner.md` | Neuroscience reasoner |
| `research/evidence.md`, `synthesis.md` | Research answers |
| `explain-brain/system.md` | Explain My Brain |
| `thought-explorer/system.md` | Thought Explorer |
| `interventions/experiments.md` | Experiment design |
| `safety/classifier.md` | Safety classifier |

Prompts must reinforce: no invented citations; educational boundaries; avoid stock greeting/template replies when analyzing real user content.

## Change checklist

- Edit a prompt → note which agent/API uses it in this doc.  
- Add curated papers → `seed_data.py` with DOI/PMID + research tests.  
- Do not put personal conversation content into prompts or knowledge files.
