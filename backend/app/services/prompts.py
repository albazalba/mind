from __future__ import annotations

from functools import lru_cache

from app.config import get_settings


@lru_cache
def load_prompt(relative_path: str) -> str:
    path = get_settings().prompts_dir / relative_path
    if not path.exists():
        raise FileNotFoundError(f"Prompt not found: {relative_path}")
    return path.read_text(encoding="utf-8")
