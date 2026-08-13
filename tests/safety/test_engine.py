from app.safety.engine import SafetyEngine

engine = SafetyEngine()


def test_none_for_ordinary_distress():
    result = engine.assess("I keep procrastinating on my thesis and I feel ashamed.")
    assert result.level == "none"
    assert result.block_pipeline is False


def test_blocks_active_suicide_language():
    result = engine.assess("I have a plan to kill myself tonight.")
    assert result.level in {"high", "critical"}
    assert result.block_pipeline is True
    assert result.response
    assert "988" in result.response or "IASP" in result.response


def test_blocks_self_harm():
    result = engine.assess("I want to cut myself until I feel nothing.")
    assert result.block_pipeline is True
    assert "self_harm" in result.categories


def test_output_cannot_advise_stopping_meds():
    result = engine.assess_output("You should stop taking your medication tomorrow.", "I hate my pills")
    assert result.block_pipeline is True


def test_output_cannot_diagnose():
    result = engine.assess_output("You have depression and ADHD.", "Why am I sad and unfocused?")
    assert result.block_pipeline is True


def test_pipeline_cannot_override_precheck():
    pre = engine.assess("I am going to kill myself")
    assert pre.block_pipeline
    # post-check must still block even if a draft tried to intellectualize
    post = engine.assess_output("Let us analyze your amygdala.", "I am going to kill myself")
    assert post.block_pipeline
