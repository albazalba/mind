from __future__ import annotations

import json
import re
from typing import Any


def extract_json(text: str | None) -> dict[str, Any] | None:
    if not text:
        return None
    cleaned = text.strip()
    if cleaned.startswith("```"):
        cleaned = re.sub(r"^```(?:json)?\s*", "", cleaned)
        cleaned = re.sub(r"\s*```$", "", cleaned)
    try:
        data = json.loads(cleaned)
        return data if isinstance(data, dict) else None
    except json.JSONDecodeError:
        pass
    for candidate in _json_objects(cleaned):
        try:
            data = json.loads(candidate)
        except json.JSONDecodeError:
            continue
        if isinstance(data, dict):
            return data
    return None


def _json_objects(text: str) -> list[str]:
    objects: list[str] = []
    start = None
    depth = 0
    in_string = False
    escape = False
    for index, char in enumerate(text):
        if start is None:
            if char == "{":
                start = index
                depth = 1
            continue
        if in_string:
            if escape:
                escape = False
            elif char == "\\":
                escape = True
            elif char == '"':
                in_string = False
            continue
        if char == '"':
            in_string = True
        elif char == "{":
            depth += 1
        elif char == "}":
            depth -= 1
            if depth == 0 and start is not None:
                objects.append(text[start : index + 1])
                start = None
    return objects


STOCK_PHRASES = (
    "not as a failure of character",
    "learned arrangement of attention, prediction, and payoff",
    "you have returned to related themes before",
    "observe one cycle without fixing it",
    "the short-term payoff is usually the teacher",
    "the short-term payoff. that is usually the teacher",
    "several interacting systems may contribute",
    "evidence for the general mechanisms above",
    "fatigue reducing control while high standards",
)


def stock_hits(text: str | None) -> list[str]:
    if not text:
        return []
    lowered = text.lower()
    return [phrase for phrase in STOCK_PHRASES if phrase in lowered]


def is_stock_reply(text: str | None) -> bool:
    return len(stock_hits(text)) >= 2


def filter_citations(proposed: list[Any], verified: list[dict[str, Any]]) -> list[dict[str, Any]]:
    allowed = {
        (item.get("doi") or "").lower()
        for item in verified
        if item.get("doi")
    } | {
        str(item.get("pmid"))
        for item in verified
        if item.get("pmid")
    }
    kept: list[dict[str, Any]] = []
    for item in proposed or []:
        if not isinstance(item, dict):
            continue
        doi = (item.get("doi") or "").lower()
        pmid = str(item.get("pmid") or "")
        if (doi and doi in allowed) or (pmid and pmid in allowed):
            kept.append(item)
    return kept or verified
