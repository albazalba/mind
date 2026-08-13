from app.agents.composer import paper_to_citation
from app.retrieval.research import classify_study_type, evidence_for_type
from app.seed_data import PAPERS


def test_every_seed_paper_has_doi_or_pmid():
    for paper in PAPERS:
        assert paper.get("doi") or paper.get("pmid"), paper["title"]
        assert paper["year"]
        assert paper["title"]


def test_composer_drops_papers_without_identifiers():
    class Fake:
        title = "Untitled claim"
        year = 2020
        journal = "Nowhere"
        doi = None
        pmid = None
        study_type = "theoretical"
        evidence_strength = "speculative"
        url = ""
        findings = ""

    assert paper_to_citation(Fake()) is None


def test_study_type_ranking():
    assert classify_study_type("A systematic review of sleep and memory") == "systematic-review"
    assert evidence_for_type("meta-analysis") == "high"
    assert evidence_for_type("theoretical") == "speculative"
