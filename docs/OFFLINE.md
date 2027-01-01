# Offline setup

OSMA is meant to run on a machine you control. This page is a map of what needs the network, what works after that, and what still leaves the machine. It describes this repository as it is now. It is not a claim that every laptop can compile Bitcoin Core offline.

## What needs the internet

These steps need a network the first time, or whenever you refresh them.

| Step | What is contacted | Why |
| --- | --- | --- |
| Clone OSMA | `github.com` | `git clone https://github.com/Walima15/OpenSource-Mentor-AI.git` |
| Python packages | PyPI (`pypi.org`) | `make install` / `pip install -r services/agent-api/requirements.txt` |
| Node packages | the npm registry | `npm ci` in `apps/web` |
| First Next.js font compile | Google Fonts, at **build or first `next dev` compile** | `next/font/google` downloads Fraunces and Source Sans 3, then the app serves those files itself. A later production start does not fetch the fonts again if `.next` is already built. |
| Optional Ollama models | Ollama's model registry | `ollama pull llama3.2` and, for the IDE, `ollama pull qwen2.5-coder:1.5b` |
| Workspace clones | `github.com` | The local IDE runs `git clone` of BDK, rust-bitcoin, Bitcoin Core, or LDK into `~/.osma/workspaces` (or `OSMA_WORKSPACE_ROOT`) |
| Live GitHub tools | `https://api.github.com` | Issue search, file reads, and pull-request review notes. This happens in guide mode too. |
| Optional cloud model | the host in `OPENAI_BASE_URL` | Only if you set a non-empty `OPENAI_API_KEY` **and** point the base URL at a cloud endpoint |
| Updates | GitHub, PyPI, npm, and Ollama again | `git pull`, dependency reinstalls, and `ollama pull` |
| Docker images | Docker Hub or the configured registry, plus apt/pip/npm inside the build | `make up` / `docker compose up --build` |
| Monaco editor (before this change) | `cdn.jsdelivr.net` | `@monaco-editor/react` defaults to that CDN. This tree now points the loader at the local `monaco-editor` package so the editor does not need that CDN after `npm ci`. |

Opening a lesson page in the browser also loads any `https://` links you click. Those are ordinary browser requests to the cited docs. OSMA does not prefetch them.

## What works fully offline afterwards

After the install, a production or already-compiled web build, and (if you want them) the Ollama models and workspace clones:

- Guide mode with an empty `OPENAI_API_KEY`. No language model is called.
- Reading the curriculum, including Start here, and grading quizzes on the local API.
- Project setup notes that ship in the repository.
- The local IDE **reading** a clone that is already on disk.
- A conversational mentor, if Ollama is already installed, the model is already pulled, and `OPENAI_BASE_URL` stays on loopback.
- The hosted demo UI (`NEXT_PUBLIC_OSMA_DEMO=true`) after its own `npm ci` and build. That demo does not call the FastAPI process, Ollama, or GitHub. Sample chat stays in that browser's `localStorage`.

These do **not** work offline:

- Searching live GitHub issues or fetching a live pull request.
- Creating a new workspace clone.
- Pulling a new Ollama model.
- Installing or updating dependencies.
- Building Bitcoin Core, LND, or LDK unless the toolchains and source trees are already on the machine. Those upstream builds may also fetch crates, Go modules, or other packages.

## Pre-download for an offline machine

Do this on a machine that has the network, then copy the result.

```bash
git clone https://github.com/Walima15/OpenSource-Mentor-AI.git
cd OpenSource-Mentor-AI
make setup
cd apps/web && npm run build && cd ../..
```

Optional, still on the networked machine:

```bash
# Conversational mentor
ollama pull llama3.2

# IDE suggestions
ollama pull qwen2.5-coder:1.5b

# Workspace clones, if you want the IDE without GitHub later
# Start the API once and clone from /workspace, or clone yourself into ~/.osma/workspaces
```

Copy to the offline machine:

- the OSMA tree, including `services/agent-api/.venv` and `apps/web/node_modules` and `apps/web/.next`
- `~/.ollama` if you pulled models
- `~/.osma/workspaces` if you cloned IDE repositories
- a filled `.env` with an empty `OPENAI_API_KEY` for guide mode, or a placeholder key only if Ollama is already local

On the offline machine, start the already-built app rather than `next dev` if you want to avoid a font download:

```bash
# API
cd services/agent-api && .venv/bin/uvicorn app.main:app --host 127.0.0.1 --port 8000

# Web, production build
cd apps/web && AGENT_API_URL=http://127.0.0.1:8000 npm run start -- --hostname 127.0.0.1 --port 3000
```

`make start` uses `next dev`. The first compile can still try to download Google Fonts if those files are not already cached.

Python 3.11+, Node.js 22, and git must already be installed on the offline machine. This repository does not vendor those runtimes.

## Conversation database: unencrypted on disk

Local conversations are stored in SQLite. The file is **not encrypted**.

| Setup | Where the file lives |
| --- | --- |
| `make start` / `make dev` | `services/agent-api/data/osma.db` (from `DATABASE_URL=sqlite:///./data/osma.db`, resolved under `services/agent-api`) |
| Docker Compose | the `osma-data` volume, mounted at `/data/osma.db` inside the API container |

The file holds conversation ids, titles, timestamps, roles, message text, and a short tool trace. It does not store `OPENAI_API_KEY` or `GITHUB_TOKEN`. Anyone who can read the file can read the chats. There are no accounts.

Quiz scores are not written to that database. The browser keeps the language choice in `localStorage` under `osma-locale`. The hosted demo keeps sample chat in `localStorage` under `osma-demo-conversations`.

To delete local conversations, stop the API and remove the database file:

```bash
# host install
rm -f services/agent-api/data/osma.db

# Compose
docker compose down
docker volume rm opensource-mentor-ai_osma-data
```

Confirm the volume name with `docker volume ls` if Compose named it differently. Deleting the file does not wipe copies, backups, or disk snapshots.

Encryption of that database is on the roadmap. It is not implemented.

## Network calls and telemetry in this code

Checked in this tree:

- No analytics SDK, no OSMA telemetry endpoint, and no usage ping.
- Next.js telemetry is disabled in CI and Docker (`NEXT_TELEMETRY_DISABLED=1`). A local `next build` without that variable may still follow Next.js's own telemetry default. That is Next.js, not an OSMA counter.
- The browser talks to the Next.js app. In a local install that app proxies only `/health` and `/api/v1/*` to `127.0.0.1`, `localhost`, or `agent-api`.
- The API calls `https://api.github.com` when a tool needs live GitHub data.
- The API calls `OPENAI_BASE_URL` only when `OPENAI_API_KEY` is non-empty. The default URL is `http://127.0.0.1:11434/v1`.
- The workspace IDE clones from `https://github.com/<owner>/<repo>.git`.
- `next/font/google` downloads fonts at compile time.
- After this change, the Monaco loader uses the local `monaco-editor` package instead of `cdn.jsdelivr.net`.

See also [PRIVACY.md](PRIVACY.md) and [SECURITY.md](../SECURITY.md).
