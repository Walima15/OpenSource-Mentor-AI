"""Start-here path: lessons, sources, and accurate first-contribution advice."""

from __future__ import annotations

from app.content.loader import LESSONS, PATHS, lessons_for_path
from app.tools.curriculum import explain_concept, grade_quiz

START_HERE_IDS = [
    "start-bitcoin-basics",
    "start-build-bitcoin-core",
    "start-good-first-issues",
    "start-bitcoin-core-pr",
    "start-lightning-contribution",
    "start-reviewing-prs",
]


def test_start_here_path_has_the_six_lessons():
    path = next(item for item in PATHS if item.id == "start-here")
    assert path.order == 0
    lessons = lessons_for_path("start-here")
    assert [lesson.id for lesson in lessons] == START_HERE_IDS
    for lesson in lessons:
        assert lesson.sources
        for source in lesson.sources:
            assert source.url.startswith("https://")
        assert "Exercise" in lesson.body
        assert lesson.quiz


def test_build_lesson_uses_current_cmake_commands():
    body = LESSONS["start-build-bitcoin-core"].body
    assert "cmake -B build" in body
    assert "cmake --build build" in body
    assert "doc/build-unix.md" in body
    assert "libboost-dev" in body


def test_good_first_issue_lesson_does_not_claim_core_still_uses_the_label():
    body = LESSONS["start-good-first-issues"].body.lower()
    assert "removed" in body
    assert "review" in body
    assert "https://github.com/bitcoin/bitcoin/contribute" in LESSONS["start-good-first-issues"].body


def test_lnd_lesson_uses_documented_install_command():
    body = LESSONS["start-lightning-contribution"].body
    assert "git clone https://github.com/lightningnetwork/lnd" in body
    assert "make install" in body
    assert "cargo test" in body


def test_start_here_quiz_grades():
    lesson = LESSONS["start-reviewing-prs"]
    correct = [question.answer for question in lesson.quiz]
    graded = grade_quiz({"lesson_id": lesson.id, "answers": correct})
    assert graded["score"] == len(correct)


def test_explain_build_bitcoin_core_finds_start_here():
    result = explain_concept({"query": "How do I build Bitcoin Core?"})
    assert result["lesson"]["id"] in {"start-build-bitcoin-core", "project-maps"}
    # The start-here lesson is the dedicated build walkthrough.
    focused = explain_concept({"query": "cmake bitcoin core unix build"})
    assert focused["lesson"]["id"] == "start-build-bitcoin-core"
