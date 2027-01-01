#!/usr/bin/env python3
"""Export curriculum and project guides for the hosted demo bundle.

The demo never talks to the FastAPI process. This script writes a JSON snapshot
the Next.js app can serve with no Ollama and no backend.
"""

from __future__ import annotations

import json
import sys
from pathlib import Path

ROOT = Path(__file__).resolve().parents[1]
API = ROOT / "services" / "agent-api"
sys.path.insert(0, str(API))

from app.content.loader import LESSONS, PATHS, PROJECTS, lessons_for_path, public_lesson  # noqa: E402
from app.content.review_guides import checklist_for  # noqa: E402
from app.tools.projects import get_project_guide, list_projects  # noqa: E402
from app.workspace.profiles import IDE_SLUGS, profile_for  # noqa: E402
RECOMMENDED_CODE_MODEL = "qwen2.5-coder:1.5b"


def main() -> None:
    paths = []
    for path in sorted(PATHS, key=lambda item: item.order):
        lessons = lessons_for_path(path.id)
        paths.append(
            {
                **path.model_dump(),
                "lessons": [
                    {
                        "id": lesson.id,
                        "title": lesson.title,
                        "summary": lesson.summary,
                        "order": lesson.order,
                    }
                    for lesson in lessons
                ],
            }
        )

    lessons = {}
    quizzes = {}
    for lesson in LESSONS.values():
        lessons[lesson.id] = public_lesson(lesson)
        quizzes[lesson.id] = [
            {
                "prompt": question.prompt,
                "choices": question.choices,
                "answer": question.answer,
                "explanation": question.explanation,
            }
            for question in lesson.quiz
        ]

    projects = {}
    for slug in PROJECTS:
        projects[slug] = get_project_guide({"project": slug})

    ide_projects = []
    for slug in IDE_SLUGS:
        project = PROJECTS[slug]
        profile = profile_for(slug)
        ide_projects.append(
            {
                "slug": project.slug,
                "name": project.name,
                "owner": project.owner,
                "repo": project.repo,
                "language": project.language,
                "summary": project.summary,
                "clone_note": profile.clone_note if profile else "",
                "contributing": project.contributing,
                "setup_steps": project.setup_steps,
                "test_steps": project.test_steps,
                "checklist": checklist_for(slug),
                "issue_hint": profile.issue_hint if profile else "",
                "learn_links": [
                    {"href": href, "label": label}
                    for href, label in (profile.learn_links if profile else ())
                ],
                "file_chars": profile.file_chars if profile else 12_000,
                "recommended_model": RECOMMENDED_CODE_MODEL,
            }
        )

    payload = {
        "paths": paths,
        "lessons": lessons,
        "quizzes": quizzes,
        "projects": list_projects({})["projects"],
        "project_guides": projects,
        "ide_projects": ide_projects,
        "recommended_model": RECOMMENDED_CODE_MODEL,
    }

    out = ROOT / "apps" / "web" / "src" / "demo" / "content.json"
    out.parent.mkdir(parents=True, exist_ok=True)
    out.write_text(json.dumps(payload, indent=2, ensure_ascii=False) + "\n", encoding="utf-8")
    print(f"Wrote {out.relative_to(ROOT)} ({out.stat().st_size} bytes)")


if __name__ == "__main__":
    main()
