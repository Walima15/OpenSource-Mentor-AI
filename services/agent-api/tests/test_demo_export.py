"""The committed demo snapshot stays aligned with the curriculum."""

from __future__ import annotations

import json
from pathlib import Path

from app.content.loader import LESSONS, PATHS

SNAPSHOT = Path(__file__).resolve().parents[3] / "apps" / "web" / "src" / "demo" / "content.json"


def test_demo_snapshot_matches_curriculum_ids():
    payload = json.loads(SNAPSHOT.read_text(encoding="utf-8"))
    assert {path["id"] for path in payload["paths"]} == {path.id for path in PATHS}
    assert set(payload["lessons"]) == set(LESSONS)
    assert set(payload["quizzes"]) == set(LESSONS)
    start = next(path for path in payload["paths"] if path["id"] == "start-here")
    assert len(start["lessons"]) == 6
    lesson = payload["lessons"]["start-build-bitcoin-core"]
    assert "answer" not in lesson["quiz"][0]
    assert payload["quizzes"]["start-build-bitcoin-core"][0]["answer"] in {0, 1, 2, 3}
