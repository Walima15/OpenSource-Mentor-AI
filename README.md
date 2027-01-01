# OSMA — Open Source Mentor AI

OSMA is a local-first mentor for developers who want to contribute to Bitcoin and Lightning open source. The mission is practical: help African developers, starting in Zambia, learn the protocol, build the software, and review a patch without handing their study notes to a hosted model.

The app runs on your machine. Guide mode is the default. With an empty `OPENAI_API_KEY`, the curriculum, project guides, and GitHub tools work, and no language model is called. A conversational mentor is optional. The default endpoint is local Ollama (`llama3.2` at `http://127.0.0.1:11434/v1`).

OSMA does not open pull requests, and it will not ACK code you have not read.

Maintainer: Mwila Alfred Walima, Lusaka, Zambia. Licence: [MIT](LICENSE).

## Who it is for

Developers who can already program and want a first honest path into Bitcoin Core, Lightning implementations, and the libraries around them. The [Start here](apps/web) path is written for that first month of work: basics, a real build, how to find work, a first pull request, LND or LDK, and review.

This README does not claim users, pilots, partners, or adoption numbers. See [Adoption](#adoption).

## Features

- **Start here path.** Six lessons with exercises and links to official docs: Bitcoin basics for developers; building Bitcoin Core; finding good first issues; a first Bitcoin Core pull request; a first LND or LDK contribution; reviewing pull requests.
- **Existing curriculum.** Bitcoin fundamentals, Lightning, and contribution craft, each lesson ending in a quiz graded locally.
- **Project guides.** Bitcoin Core, libsecp256k1, rust-bitcoin, rust-miniscript, BDK, LDK, LND, Core Lightning, BTCPay Server, and the Lightning BOLTs.
- **Guide mode.** Phrase-routed answers from the local notes and tools. No model is called.
- **Optional local model.** Ollama on loopback. Cloud OpenAI is a separate opt-in.
- **Workspace IDE.** Shallow clones of BDK, rust-bitcoin, Bitcoin Core, and LDK, outside this source tree. No terminal, commit, push, or pull request.
- **Hosted demo.** Guide mode, sample lessons, and a labelled read-only sample IDE, with no Ollama and no backend. See [Hosted demo](#hosted-demo).
- **Languages.** English UI and curriculum. Bemba and Nyanja scaffolding for key UI and the Start here path, marked in the UI and in the files as a draft pending native-speaker review.

## Local-first and private use

In the default local install:

- No account and no OSMA telemetry.
- Guide mode does not call Ollama and does not call a cloud model.
- Lessons and quizzes are read and graded on the machine.
- Conversations stay in a local SQLite file.
- `OPENAI_API_KEY` and `GITHUB_TOKEN` stay in the environment. They are not stored in SQLite.

What never leaves the machine in guide mode: chat text, quiz answers, and the local database. Public GitHub lookups still leave the machine when you ask about an issue, file, or pull request. Details: [docs/PRIVACY.md](docs/PRIVACY.md).

If you set a non-empty key and leave the base URL on `http://127.0.0.1:11434/v1`, the prompt goes to Ollama on this computer. Cloud OpenAI is used only if you set that base URL, a cloud model name, and a real key yourself.

## Quick setup

Requirements: Python 3.11+, Node.js 22, and git. Ollama is optional.

```bash
make start
```

`make start` copies `.env.example` to `.env` when `.env` is missing, installs dependencies when they are missing, and starts the API and the web app.

- Web: http://127.0.0.1:3000
- API: http://127.0.0.1:8000 (docs at http://127.0.0.1:8000/docs)

Leave `OPENAI_API_KEY` empty for guide mode. For a local model:

```bash
ollama pull llama3.2
# In .env, set OPENAI_API_KEY to any non-empty placeholder.
```

Docker: `make up`. Checks: `make check`.

The hosted demo UI, with no API: `make web-demo` then open http://127.0.0.1:3000.

## Offline setup

The first install needs the network: clone this repository, install Python and npm packages, and compile the web app (Google Fonts are downloaded at that compile and then served locally). Pulling Ollama models, cloning Bitcoin repositories into the IDE, live GitHub lookups, and later updates also need the network.

After that, guide mode, the curriculum, quizzes, and an already-built web app work offline. The local conversation database is **unencrypted** SQLite at `services/agent-api/data/osma.db` (Compose: `/data/osma.db` in the `osma-data` volume). Delete that file to erase local chats. Encryption is on the roadmap and is not implemented.

The full list of network calls, including GitHub, optional Ollama or cloud models, fonts, and how to pre-download for an offline machine, is in [docs/OFFLINE.md](docs/OFFLINE.md).

## Hosted demo

The demo is a Next.js build of `apps/web` with `NEXT_PUBLIC_OSMA_DEMO=true`. It serves the curriculum snapshot in `apps/web/src/demo/content.json`, answers in guide mode from those notes, and opens a **sample, read-only** IDE. It does not clone GitHub, call Ollama, or need the FastAPI process.

This repository is ready to deploy on Netlify's free tier. It is not deployed from this change. After the owner approves, use:

| Setting | Value |
| --- | --- |
| Base directory | `apps/web` |
| Build command | `npm ci && npm run build:demo` |
| Publish directory | `.next` |
| Node version | `22` |

[`netlify.toml`](netlify.toml) already sets those values, plus `NEXT_PUBLIC_OSMA_DEMO=true`. No secrets are required.

## Screenshots

Guide-mode frames from the local app, and demo frames from the hosted-demo UI:

![OSMA home page](docs/assets/home.png)

![Curriculum paths](docs/assets/curriculum.png)

![UTXO lesson and quiz](docs/assets/lesson-utxo.png)

![Bitcoin Core project guide](docs/assets/project-bitcoin-core.png)

![Guide mode answer for UTXOs](docs/assets/guide-mode-utxo.png)

Demo captures live in [`docs/screenshots/`](docs/screenshots/):

![Hosted demo home](docs/screenshots/01-home.png)

![Start here path](docs/screenshots/02-start-here.png)

![Bitcoin Core build lesson](docs/screenshots/03-build-lesson.png)

![Guide mode in the hosted demo](docs/screenshots/04-guide-mode.png)

![Sample read-only IDE](docs/screenshots/05-sample-ide.png)

![Bemba draft pending native-speaker review](docs/screenshots/06-bemba-draft.png)

## Start here

Open `/learn/start-here` in the app. The six lessons are:

1. Bitcoin basics for developers
2. Setting up and building Bitcoin Core
3. Finding good first issues
4. Making a first Bitcoin Core pull request
5. Making a first LND or LDK contribution
6. Reviewing pull requests

Each lesson cites upstream docs. When a command and the repository disagree, follow the repository.

## Roadmap

Numbers below are **targets**, not results. The app does not send telemetry. The longer plan is in [docs/ROADMAP.md](docs/ROADMAP.md).

| Milestone | Done when |
| --- | --- |
| Start here path | The six lessons, exercises, and source links are in the tree and covered by tests. |
| Hosted demo | A Netlify build of the demo works with no Ollama and no backend. |
| Language drafts | English plus Bemba and Nyanja drafts for key UI and Start here, labelled pending native-speaker review. |
| Reviewed languages | **Target:** native-speaker review recorded in the repository for each shipped language. |
| v0.2.0 | Next release after the published `v0.1.0` tag. Notes are in `docs/releases/v0.2.0.md`. The tag is not created in this change. |
| Pilots | **Target:** cohorts only after a host agrees. None has been run. |
| First upstream pull requests | **Target:** learners open their own pull requests. OSMA will not open them. |

## Adoption

This section is intentionally empty. OSMA does not phone home. Installs, lesson completions, and pull requests will be listed here only when people choose to report them.

| Measure | Reported |
| --- | --- |
| Local installs | — |
| Learners who finished Start here | — |
| Upstream pull requests learners opened | — |
| Native-speaker language reviews | — |

## Architecture

```
Browser
  └─ Next.js (apps/web)          chat, curriculum, project pages, demo bundle
       └─ same-origin proxy      only /health and /api/v1/*  (local install)
            └─ FastAPI (services/agent-api)
                 ├─ mentor loop  OpenAI-compatible /chat/completions
                 ├─ tools        curriculum, projects, GitHub, review
                 └─ SQLite       conversations only
```

The hosted demo skips the proxy and the API. The browser reads the bundled snapshot.

## Workspace

`/workspace` is a local IDE for BDK, rust-bitcoin, Bitcoin Core, and LDK. Choose one and OSMA runs a shallow `git clone` into `~/.osma/workspaces`. The hosted demo opens sample files instead and refuses writes.

Guide mode still needs no API key. A suggested edit needs a local model. Nothing is written until you accept it. There is no terminal.

## Configuration

| Variable | Purpose |
| --- | --- |
| `OPENAI_API_KEY` | Empty enables guide mode. Any non-empty value calls `OPENAI_BASE_URL`. |
| `OPENAI_BASE_URL` | Default `http://127.0.0.1:11434/v1` (Ollama). |
| `OPENAI_MODEL` | Default `llama3.2`. |
| `GITHUB_TOKEN` | Optional. Public GitHub lookups still leave the machine without it. |
| `NEXT_PUBLIC_OSMA_DEMO` | `true` turns on the hosted demo bundle. |

Do not commit `.env`.

## Tests

```bash
make check
```

API tests cover the curriculum, including Start here, project guides, GitHub tools, guide mode, and the demo snapshot. Web tests cover the proxy allowlist, the demo API, and the i18n drafts.

## Limitations

- No accounts. Keep the local API on localhost. See [SECURITY.md](SECURITY.md).
- Guide mode is not a free-form tutor.
- OSMA does not fork, push, or open pull requests.
- Setup steps are a map. Follow the upstream repository when they disagree.
- Bitcoin Core removed its `good first issue` label. Review is the recommended first contribution there.
- Bemba and Nyanja strings are drafts pending native-speaker review.
- The hosted demo is sample content, not a live mentor service.

## Project docs

- [Roadmap](docs/ROADMAP.md)
- [Changelog](CHANGELOG.md)
- [Contributing](CONTRIBUTING.md)
- [Security](SECURITY.md)
- [Privacy](docs/PRIVACY.md)
- [Offline setup](docs/OFFLINE.md)
- [Languages](docs/I18N.md)
- [v0.2.0 release notes](docs/releases/v0.2.0.md)
- [License](LICENSE) — MIT, Copyright (c) 2026 Mwila Alfred Walima

## License

[MIT](LICENSE). Copyright (c) 2026 Mwila Alfred Walima.
