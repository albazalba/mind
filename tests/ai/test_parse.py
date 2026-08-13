from app.ai.parse import extract_json, filter_citations, is_stock_reply


def test_extract_json_from_fences():
    raw = """```json
    {"markdown": "Hello", "clarifying": null}
    ```"""
    parsed = extract_json(raw)
    assert parsed
    assert parsed["markdown"] == "Hello"


def test_extract_json_from_preamble():
    raw = 'Sure — here is the analysis:\n{"markdown": "A loop of relief", "sidebar": {"why": "avoidance"}}'
    parsed = extract_json(raw)
    assert parsed
    assert parsed["markdown"] == "A loop of relief"


def test_stock_reply_detects_template():
    generic = (
        "A useful way to read this is not as a failure of character, "
        "but as a learned arrangement of attention, prediction, and payoff. "
        "Observe one cycle without fixing it."
    )
    assert is_stock_reply(generic)
    assert not is_stock_reply(
        "When you sit down to write and the phone is already in your hand, "
        "the first move is usually not a decision about writing."
    )


def test_filter_drops_invented_dois():
    verified = [{"title": "Real", "doi": "10.1126/science.275.5306.1593", "pmid": "9278512"}]
    proposed = [
        {"title": "Fake", "doi": "10.1234/fake"},
        {"title": "Real", "doi": "10.1126/science.275.5306.1593"},
    ]
    kept = filter_citations(proposed, verified)
    assert len(kept) == 1
    assert kept[0]["doi"] == "10.1126/science.275.5306.1593"
