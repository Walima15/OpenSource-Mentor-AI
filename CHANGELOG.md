# Changelog

All notable changes to OSMA are documented in this file.

The format follows [Keep a Changelog](https://keepachangelog.com/en/1.1.0/), and the version number follows [Semantic Versioning](https://semver.org/spec/v2.0.0.html).

## [Unreleased]

## [0.2.0] - Unreleased

Next release after the published `v0.1.0` tag. These notes are in the tree so the owner can tag `v0.2.0` after approving the merge. This change does not create the tag or the GitHub Release.

### Added

- Start here path for a first contribution: Bitcoin basics, building Bitcoin Core, finding work, a first Bitcoin Core pull request, a first LND or LDK contribution, and reviewing pull requests. Lessons cite upstream docs and include exercises.
- Hosted demo mode with no Ollama and no backend: guide mode, sample lessons, and a labelled read-only sample IDE. `netlify.toml` makes that demo deployable on Netlify's free tier. This change does not deploy it.
- i18n scaffolding for English, Bemba, and Nyanja covering key UI and the Start here path. Bemba and Nyanja are marked in the UI and in the files as drafts pending native-speaker review.
- [docs/OFFLINE.md](docs/OFFLINE.md): which steps need the network, what works offline afterwards, how to pre-download, and where the unencrypted conversation database lives.
- Bitcoin Core and LDK can be cloned in the IDE next to BDK and rust-bitcoin. Bitcoin Core uses a shallow blobless sparse checkout of the source, docs, functional tests, and CI files.
- A local IDE at `/workspace` for BDK and rust-bitcoin, later extended to Bitcoin Core and LDK. OSMA shallow-clones the repository outside its own source tree, with git hooks disabled.

### Changed

- README rewritten for the Zambia and Africa contributor mission, local-first privacy, setup, screenshots, offline use, and an empty Adoption section.
- Declared versions are `0.2.0` in `apps/web/package.json`, the matching lockfile entries, `services/agent-api/pyproject.toml`, and the FastAPI `version` field.
- The Monaco editor loads from the local `monaco-editor` package instead of the default jsDelivr CDN.
- Bitcoin Core's removed `good first issue` label is reflected in the project notes and the Start here path.

### Removed

- `docs/HRF_APPLICATION_DRAFT.md`. The public tree no longer carries that application draft.

### Security

- The local SQLite conversation database remains unencrypted. Encryption is documented as roadmap work, not as a shipped control.

## [0.1.0] - 2026-11-28

Published release. Tag `v0.1.0` and the GitHub Release exist. Notes: [docs/releases/v0.1.0.md](docs/releases/v0.1.0.md).

First public release of the local-first mentor. The product in this version starts at commit `58c7fc3` (31 October 2026), which replaced an earlier hosted prototype.

### Added

- FastAPI mentor and Next.js web app for learning to contribute to Bitcoin open-source projects (31 October 2026).
- Guide mode: with an empty `OPENAI_API_KEY`, curriculum, project guides, and GitHub tools still answer, and no language model is called.
- Three English learning paths and quizzes graded by the local API: Bitcoin fundamentals (8 lessons), Lightning (3 lessons), and contribution craft (8 lessons).
- Project guides for Bitcoin Core, libsecp256k1, rust-bitcoin, rust-miniscript, BDK, LDK, LND, Core Lightning, BTCPay Server, and the Lightning BOLTs.
- GitHub tools for public issues, repository files, contribution planning, and pull-request review notes. The mentor does not open pull requests and does not ACK a diff.
- SQLite storage for local conversations only. No accounts and no telemetry.
- Optional OpenAI-compatible chat. Defaults point at local Ollama (`llama3.2`, `http://127.0.0.1:11434/v1`). Cloud OpenAI is opt-in (26 November 2026).
- MIT license, `CONTRIBUTING.md`, `SECURITY.md`, and `docs/PRIVACY.md` (26 November 2026).
- GitHub Actions CI for API `ruff` and `pytest`, and for web lint, test, and production build (27 November 2026).
- One-command local startup with `make start` and one-command Compose with `make up` (27 November 2026).

### Changed

- Next.js and `eslint-config-next` are 16.4.5 (27 November 2026).
- Package versions declared by the repo are `0.1.0`: `apps/web/package.json`, the matching lockfile entries, `services/agent-api/pyproject.toml`, and the FastAPI `version` field. They previously read `1.0.0`, which was ahead of this first release.

### Security

- Web proxy forwards only to `localhost`, `127.0.0.1`, or the Compose hostname `agent-api`.
- Plain HTTP to the model endpoint is limited to loopback. Redirects from GitHub and from the model endpoint are not followed.
- Logs pass through a redaction filter. Secrets stay in the environment and are not written to SQLite.
