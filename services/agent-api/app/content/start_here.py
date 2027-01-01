"""Start-here path for developers contributing to Bitcoin and Lightning open source.

Teaching notes, not a specification. Commands and process follow the upstream
docs cited in each lesson. When a command and the repository disagree, follow
the repository.
"""

from __future__ import annotations

LESSONS: list[dict] = [
    {
        "id": "start-bitcoin-basics",
        "path_id": "start-here",
        "title": "Bitcoin basics for developers",
        "order": 1,
        "summary": "The pieces a contributor must be able to name before touching a Bitcoin codebase.",
        "concepts": ["utxo", "transaction", "block", "consensus", "full node"],
        "keywords": [
            "bitcoin basics",
            "for developers",
            "start here",
            "utxo",
            "full node",
            "satoshi",
        ],
        "sources": [
            {
                "title": "Bitcoin whitepaper",
                "url": "https://bitcoin.org/bitcoin.pdf",
            },
            {
                "title": "Bitcoin Developer Guide",
                "url": "https://developer.bitcoin.org/devguide/",
            },
            {
                "title": "Bitcoin Developer Guide — Transactions",
                "url": "https://developer.bitcoin.org/devguide/transactions.html",
            },
            {
                "title": "Bitcoin Developer Guide — Block Chain",
                "url": "https://developer.bitcoin.org/devguide/block_chain.html",
            },
        ],
        "body": """You do not need to memorise the whole protocol before you contribute. You do need a working picture of what a full node stores and checks. This lesson is that picture. Later lessons in Bitcoin fundamentals go deeper.

**Coins are UTXOs, not account balances.** A node stores unspent transaction outputs. Each output has a value in satoshis and a locking script. Spending names the previous output by transaction id and index (the outpoint) and supplies the unlocking data. The fee is `sum(inputs) − sum(outputs)`. Wallets hide this behind a balance. Wallet bugs are usually UTXO bugs. Source: [Developer Guide — Transactions](https://developer.bitcoin.org/devguide/transactions.html).

**A transaction is a signed spend, not a bank transfer message.** It lists inputs, outputs, a lock time, and witness data. Nodes check the scripts, the amounts, and that each input is still unspent. If any check fails, the transaction is invalid. Miners do not get to override that.

**Blocks batch transactions and commit to history.** Each block header points at the previous block. Changing an old transaction changes every later hash. Full nodes download blocks, check the proof of work, and apply consensus rules. Source: [Developer Guide — Block Chain](https://developer.bitcoin.org/devguide/block_chain.html).

**Consensus is what every full node must agree on.** Policy (what a node relays) is not the same as consensus (what makes a block valid). Mixing those two in a patch is a common review rejection. Bitcoin Core's [developer notes](https://github.com/bitcoin/bitcoin/blob/master/doc/developer-notes.md) treat consensus code as a high-review area.

**Lightning sits on Bitcoin.** A channel is a 2-of-2 Bitcoin contract. Lightning software still has to create, sign, and watch real Bitcoin transactions. If you later work on LND or LDK, this UTXO model is still the settlement layer. Spec: [BOLTs](https://github.com/lightning/bolts).

Why this matters if you are contributing from Zambia or elsewhere in Africa: the software that holds savings is only as trustworthy as the people who can read and review it. Running a node and reading one transaction on a block explorer teaches more than a thread of slogans.

### Exercise

1. Read the [Bitcoin whitepaper](https://bitcoin.org/bitcoin.pdf) sections 2–5 (transactions, timestamp server, proof of work, network). Write five sentences in your own words.
2. Open any public block explorer and pick one confirmed transaction. Name each input's previous outpoint, each output's value, and the implied fee.
3. Open the [OSMA UTXO lesson](/learn/bitcoin-fundamentals/utxos) and take the quiz.

Do not paste explorer private data or wallet seeds into OSMA or into a GitHub issue.
""",
        "quiz": [
            {
                "prompt": "What does a Bitcoin full node treat as the spendable coins?",
                "choices": [
                    "An account balance stored per address by miners",
                    "Unspent transaction outputs identified by outpoint",
                    "The Lightning channel balance only",
                    "A SQL row in the wallet database",
                ],
                "answer": 1,
                "explanation": "The protocol tracks UTXOs. A wallet balance is a sum of those outputs, not a separate ledger.",
            },
            {
                "prompt": "Relay policy and consensus rules are:",
                "choices": [
                    "The same thing under two names",
                    "Different: policy is what a node forwards; consensus is what makes a block valid",
                    "Only relevant to miners",
                    "Defined by Lightning BOLTs",
                ],
                "answer": 1,
                "explanation": "A transaction can be valid under consensus and still not relayed under a node's policy. Patches must not mix the two.",
            },
        ],
    },
    {
        "id": "start-build-bitcoin-core",
        "path_id": "start-here",
        "title": "Setting up and building Bitcoin Core",
        "order": 2,
        "summary": "Clone, install the documented Unix dependencies, build with CMake, and run the tests.",
        "concepts": ["bitcoin core", "cmake", "build", "functional tests"],
        "keywords": [
            "build bitcoin core",
            "cmake",
            "compile",
            "setup",
            "bitcoind",
            "functional test",
        ],
        "sources": [
            {
                "title": "Bitcoin Core Unix build notes",
                "url": "https://github.com/bitcoin/bitcoin/blob/master/doc/build-unix.md",
            },
            {
                "title": "Bitcoin Core contributing guide",
                "url": "https://github.com/bitcoin/bitcoin/blob/master/CONTRIBUTING.md",
            },
            {
                "title": "Bitcoin Core test README",
                "url": "https://github.com/bitcoin/bitcoin/blob/master/test/README.md",
            },
            {
                "title": "Bitcoin Core dependencies",
                "url": "https://github.com/bitcoin/bitcoin/blob/master/doc/dependencies.md",
            },
        ],
        "body": """If you cannot build Bitcoin Core, you are not ready to change it. The commands below match [doc/build-unix.md](https://github.com/bitcoin/bitcoin/blob/master/doc/build-unix.md) as published on the `master` branch. That file wins if it has moved on.

You need git, a C++ toolchain, CMake, Python 3, and Boost. SQLite is required if you want the wallet (the default). The GUI, ZMQ, and IPC are optional.

On Debian or Ubuntu, the documented required packages plus SQLite are:

```bash
sudo apt-get update
sudo apt-get install build-essential cmake python3 libboost-dev libsqlite3-dev
```

Then clone and build:

```bash
git clone https://github.com/bitcoin/bitcoin.git
cd bitcoin
cmake -B build
cmake --build build -j$(nproc)
```

`cmake -B build -LH` lists the available options. To skip the wallet: `cmake -B build -DENABLE_WALLET=OFF`. The Unix notes recommend at least 1.5 GB of memory while compiling. On a small laptop, build with fewer jobs (`-j2`) or follow the memory notes in that same file.

Binaries land under `build/bin` (`bitcoind`, `bitcoin-cli`, and `bitcoin-qt` if you enabled the GUI).

Run the tests the Unix notes name:

```bash
ctest --test-dir build
```

Then run one functional test while you learn the harness. The contributing guide tells newcomers to learn the unit, functional, and fuzz tests before sending patches. A typical functional invocation, after a successful build, is:

```bash
build/test/functional/test_runner.py wallet_basic.py
```

Confirm the exact path in [test/README.md](https://github.com/bitcoin/bitcoin/blob/master/test/README.md) if your tree differs.

OSMA's local workspace can clone a sparse copy of Bitcoin Core for reading. It does not compile the node and it does not run these tests. Build on your own machine.

### Exercise

1. Build Bitcoin Core from a fresh clone using the commands above, or the current `doc/build-unix.md` if the package list changed.
2. Run `ctest --test-dir build` and save the last 20 lines of output in your notes. Do not paste secrets.
3. Run one functional test. Write down the command you used and whether it passed.
4. Open `doc/developer-notes.md` and find the section on coding style. You will need it before a pull request.
""",
        "quiz": [
            {
                "prompt": "The current Unix build entry point in Bitcoin Core is:",
                "choices": [
                    "./autogen.sh && ./configure && make",
                    "cmake -B build && cmake --build build",
                    "cargo build --release",
                    "go install ./...",
                ],
                "answer": 1,
                "explanation": "doc/build-unix.md documents CMake: cmake -B build, then cmake --build build.",
            },
            {
                "prompt": "Before opening a Bitcoin Core pull request, CONTRIBUTING.md asks you to:",
                "choices": [
                    "Skip tests if the change is a comment",
                    "Learn the build system and how to run unit, functional, and fuzz tests",
                    "Open the pull request from the master branch of bitcoin/bitcoin",
                    "Email the patch only to a maintainer",
                ],
                "answer": 1,
                "explanation": "The contributing guide says to familiarize yourself with the build system and tests before contributing.",
            },
        ],
    },
    {
        "id": "start-good-first-issues",
        "path_id": "start-here",
        "title": "Finding good first issues",
        "order": 3,
        "summary": "How to look for beginner work without trusting a stale label, and why review often comes first.",
        "concepts": ["good first issue", "help wanted", "review club", "labels"],
        "keywords": [
            "good first issue",
            "first issue",
            "beginner",
            "help wanted",
            "where to start",
            "review club",
        ],
        "sources": [
            {
                "title": "Bitcoin Core contributing guide",
                "url": "https://github.com/bitcoin/bitcoin/blob/master/CONTRIBUTING.md",
            },
            {
                "title": "Bitcoin Core PR Review Club",
                "url": "https://bitcoincore.reviews/",
            },
            {
                "title": "Bitcoin Core contribute page",
                "url": "https://github.com/bitcoin/bitcoin/contribute",
            },
            {
                "title": "LND code contribution guidelines",
                "url": "https://github.com/lightningnetwork/lnd/blob/master/docs/code_contribution_guidelines.md",
            },
            {
                "title": "BDK good first issue label",
                "url": "https://github.com/bitcoindevkit/bdk/labels/good%20first%20issue",
            },
            {
                "title": "rust-bitcoin good first issue label",
                "url": "https://github.com/rust-bitcoin/rust-bitcoin/labels/good%20first%20issue",
            },
        ],
        "body": """A "good first issue" is a GitHub label some projects use for smaller tasks. It is a hint, not a promise. Labels go stale, get removed, or attract drive-by pull requests. Always read the issue, the contributing guide, and whether someone is already assigned.

**Bitcoin Core.** As of 2026 the `good first issue` label and its issue template were removed from [bitcoin/bitcoin](https://github.com/bitcoin/bitcoin). The [contribute page](https://github.com/bitcoin/bitcoin/contribute) currently lists no good first issues. [CONTRIBUTING.md](https://github.com/bitcoin/bitcoin/blob/master/CONTRIBUTING.md) tells newcomers that in-depth reviewing and testing are the bottleneck and the most effective way to start. Join [PR Review Club](https://bitcoincore.reviews/). Search open issues yourself; do not wait for a special label.

**Projects that still use beginner labels** (check the live list; labels change):

- BDK: [good first issue](https://github.com/bitcoindevkit/bdk/labels/good%20first%20issue)
- rust-bitcoin: [good first issue](https://github.com/rust-bitcoin/rust-bitcoin/labels/good%20first%20issue)
- LND: [good first issue](https://github.com/lightningnetwork/lnd/issues?q=is%3Aissue+is%3Aopen+label%3A%22good+first+issue%22) and [good first review](https://github.com/lightningnetwork/lnd/pulls?q=is%3Aopen+is%3Apr+label%3A%22good+first+review%22)
- LDK: [good first issue](https://github.com/lightningdevkit/rust-lightning/labels/good%20first%20issue)

**LND is explicit:** new contributors should start with issue triage and pull-request review. First-time reviewer-friendly pull requests use the `good first review` label. Source: [code contribution guidelines](https://github.com/lightningnetwork/lnd/blob/master/docs/code_contribution_guidelines.md).

How to judge an issue before you claim it:

1. Can you reproduce it, or is the requested docs change clear?
2. Does it touch consensus, wallet funds, or the Lightning channel state machine? If yes, it is not a first issue.
3. Is someone already assigned or actively commenting?
4. Can you build the project and run the tests named in the contributing guide?
5. Can you explain the issue in your own words without an AI summary?

Comment on the issue before you start. Say what you plan to do. If the issue is a bug, include how you reproduced it.

OSMA can search public GitHub issues when the local API is running. The hosted demo cannot call GitHub; use the links above.

### Exercise

1. Open the Bitcoin Core [contribute page](https://github.com/bitcoin/bitcoin/contribute) and [CONTRIBUTING.md](https://github.com/bitcoin/bitcoin/blob/master/CONTRIBUTING.md). Write down what the project currently recommends as a first contribution.
2. Open the BDK and rust-bitcoin good-first-issue labels. Pick one issue. Write: the problem, the files you would read first, and why it is or is not a good first issue for you.
3. Open LND's [good first review](https://github.com/lightningnetwork/lnd/pulls?q=is%3Aopen+is%3Apr+label%3A%22good+first+review%22) list. Bookmark one pull request for the review lesson.
""",
        "quiz": [
            {
                "prompt": "Bitcoin Core's current contributing guide tells newcomers that the most effective way to start is:",
                "choices": [
                    "Opening a consensus pull request",
                    "In-depth reviewing and testing of existing work",
                    "Rewriting the README in another language without review",
                    "Waiting until a good first issue label appears",
                ],
                "answer": 1,
                "explanation": "CONTRIBUTING.md says reviewing and testing are the bottleneck and teach more than opening pull requests.",
            },
            {
                "prompt": "A GitHub 'good first issue' label means:",
                "choices": [
                    "The change is safe to merge without tests",
                    "A hint that the task may be smaller, which you still have to verify",
                    "That only first-time contributors may comment",
                    "That the issue is assigned to you",
                ],
                "answer": 1,
                "explanation": "Labels help discovery. You still read the issue, check assignment, and confirm you can build and test.",
            },
        ],
    },
    {
        "id": "start-bitcoin-core-pr",
        "path_id": "start-here",
        "title": "Making a first Bitcoin Core pull request",
        "order": 4,
        "summary": "Fork, focused commits, tests, docs, and the review etiquette Bitcoin Core actually uses.",
        "concepts": ["pull request", "fork", "commit", "ACK", "tests"],
        "keywords": [
            "first pull request",
            "bitcoin core pr",
            "fork",
            "commit message",
            "etiquette",
            "signed commit",
        ],
        "sources": [
            {
                "title": "Bitcoin Core contributing guide",
                "url": "https://github.com/bitcoin/bitcoin/blob/master/CONTRIBUTING.md",
            },
            {
                "title": "Bitcoin Core developer notes",
                "url": "https://github.com/bitcoin/bitcoin/blob/master/doc/developer-notes.md",
            },
            {
                "title": "Bitcoin Core AI policy",
                "url": "https://github.com/bitcoin/bitcoin/blob/master/doc/AI_POLICY.md",
            },
            {
                "title": "How to write a Git commit message",
                "url": "https://cbea.ms/git-commit/",
            },
        ],
        "body": """This lesson follows [Bitcoin Core CONTRIBUTING.md](https://github.com/bitcoin/bitcoin/blob/master/CONTRIBUTING.md). GUI-only changes go to [bitcoin-core/gui](https://github.com/bitcoin-core/gui). Everything else goes to [bitcoin/bitcoin](https://github.com/bitcoin/bitcoin).

**Before you write the patch.** Read the AI policy. You must understand the change, be able to write it yourself, and explain it in your own words. Do not paste AI comments to reviewers. Autonomous agents must not open or drive the pull request.

**Workflow the project documents:**

1. Fork the repository (once).
2. Create a topic branch. Do not work on `master`.
3. Commit patches. Keep commits atomic. Do not mix formatting or code moves with behaviour changes. Each commit should build and pass tests on its own.
4. Push to your fork and open the pull request.

Commit messages: short subject (50 characters max), blank line, then the reasoning. Prefix the pull request title with the area, for example `doc:`, `test:`, `rpc:`, `wallet:`, `net:`. The description says *what* and *why*. Do not put `@` mentions in the pull request description or in commit messages.

**Tests and docs.** Authors must have tested their changes and must say which tests cover them, or give the manual steps. Bug fixes should include a test that fails before the fix when that is practical. Update comments and docs when behaviour changes. Follow [developer notes](https://github.com/bitcoin/bitcoin/blob/master/doc/developer-notes.md).

**Review etiquette.**

- Reply to every review comment. You may disagree; say so.
- Do not open several pull requests for the same change.
- If asked to squash fixup commits, do that and force-push your branch.
- Rebase onto current upstream when asked: `git fetch https://github.com/bitcoin/bitcoin` then `git rebase FETCH_HEAD`.
- Concept ACK means agreement with the goal, not a code review. ACK means the reviewer reviewed that commit.
- While you wait, review someone else's pull request.

A first pull request should be small: a docs fix you can defend, a test, or a clearly reproduced bug. Do not start with consensus, refactoring of consensus code, or a drive-by style cleanup. The contributing guide says new contributors should not open refactoring pull requests.

OSMA will not open the pull request for you and will not ACK the diff.

### Exercise

1. Create a fork of `bitcoin/bitcoin` (or use a docs-only thought experiment if you cannot push yet). Create a branch named for a docs or test change.
2. Write a sample pull request title and body for a one-line docs fix: what, why, and how you checked it. Do not open the pull request unless the change is real and you have built the tree.
3. Read the AI policy and write two sentences on what you must be able to do without the model.
4. Read the peer review section of CONTRIBUTING.md and list the difference between Concept ACK and ACK.
""",
        "quiz": [
            {
                "prompt": "A Bitcoin Core pull request title should:",
                "choices": [
                    "Start with the author's GitHub username",
                    "Be prefixed with the area, such as doc: or test:",
                    "Include @mentions of maintainers",
                    "Always start with consensus: so it is noticed",
                ],
                "answer": 1,
                "explanation": "CONTRIBUTING.md lists area prefixes such as consensus, doc, rpc, wallet, test, and build.",
            },
            {
                "prompt": "If you used an AI tool while preparing a Bitcoin Core change, you must:",
                "choices": [
                    "List the model as a commit co-author",
                    "Understand and explain the work in your own words, and not paste AI replies to reviewers",
                    "Skip tests because the model already checked the code",
                    "Open the pull request from an autonomous agent account",
                ],
                "answer": 1,
                "explanation": "The AI policy requires a human author who understands the change and writes review replies themselves.",
            },
        ],
    },
    {
        "id": "start-lightning-contribution",
        "path_id": "start-here",
        "title": "Making a first LND or LDK contribution",
        "order": 5,
        "summary": "Build LND or LDK from the official docs, start with review, and keep protocol changes tied to the BOLTs.",
        "concepts": ["lnd", "ldk", "bolt", "good first review"],
        "keywords": [
            "lnd",
            "ldk",
            "lightning contribution",
            "first lightning",
            "make install",
            "cargo test",
        ],
        "sources": [
            {
                "title": "LND installation",
                "url": "https://github.com/lightningnetwork/lnd/blob/master/docs/INSTALL.md",
            },
            {
                "title": "LND code contribution guidelines",
                "url": "https://github.com/lightningnetwork/lnd/blob/master/docs/code_contribution_guidelines.md",
            },
            {
                "title": "LND review guide",
                "url": "https://github.com/lightningnetwork/lnd/blob/master/docs/review.md",
            },
            {
                "title": "LND development guidelines",
                "url": "https://github.com/lightningnetwork/lnd/blob/master/docs/development_guidelines.md",
            },
            {
                "title": "LDK contributing guide",
                "url": "https://github.com/lightningdevkit/rust-lightning/blob/main/CONTRIBUTING.md",
            },
            {
                "title": "Lightning BOLTs",
                "url": "https://github.com/lightning/bolts",
            },
        ],
        "body": """Pick one Lightning codebase for your first contribution. LND is a Go daemon. LDK (`rust-lightning`) is a Rust library you embed in a wallet. Both settle on Bitcoin. Neither is a place to start with channel-state or cryptography changes.

### LND

Install Go at the version required by `go.mod`, following [docs/INSTALL.md](https://github.com/lightningnetwork/lnd/blob/master/docs/INSTALL.md). Then, from that same install guide:

```bash
git clone https://github.com/lightningnetwork/lnd
cd lnd
make install
```

That builds the current `master` branch. For a tagged release, check out the tag first. The install guide says `master` is not recommended for mainnet.

The [contribution guidelines](https://github.com/lightningnetwork/lnd/blob/master/docs/code_contribution_guidelines.md) ask new contributors to start with issue triage and pull-request review. Use the [`good first review`](https://github.com/lightningnetwork/lnd/pulls?q=is%3Aopen+is%3Apr+label%3A%22good+first+review%22) label. Announce plans before you start work. Keep commits small. Follow [development guidelines](https://github.com/lightningnetwork/lnd/blob/master/docs/development_guidelines.md) (including the 80-character line limit and tests). CI does not run on a new pull request until a maintainer removes the `ci-hold` label. After review, add a release-note fragment under `docs/release-notes/unreleased/` unless reviewers say otherwise.

Required reading named by LND includes [Effective Go](https://go.dev/doc/effective_go), the [Bitcoin whitepaper](https://bitcoin.org/bitcoin.pdf), and the [Lightning whitepaper](https://lightning.network/lightning-network-paper.pdf). The living spec is the [BOLTs](https://github.com/lightning/bolts).

### LDK

Follow [CONTRIBUTING.md](https://github.com/lightningdevkit/rust-lightning/blob/main/CONTRIBUTING.md):

```bash
git clone https://github.com/lightningdevkit/rust-lightning.git
cd rust-lightning
cargo test
```

Format with the toolchain the contributing guide names (`cargo +1.85.0 fmt` at the time this lesson was written — check the file). Run `cargo clippy`. The minimum supported Rust version is stated in that guide (1.75.0 when this lesson was written). Commits should be atomic and each commit should compile and pass tests. Discuss design on the LDK Discord `#ldk-dev` channel or in the issue before a large change. Channel state-machine bugs can lose funds.

### Exercise

1. Build either LND (`make install`) or LDK (`cargo test`) and record the command and the result.
2. Read the contribution guide for the project you built. Write the project's own advice to new contributors in two sentences.
3. Open one `good first review` pull request on LND, or one small open pull request on LDK. Do not comment until you have read the diff. Then write a private review note: what the change claims, what you checked, and what you did not check.
4. Find the BOLT that covers payment channels ([BOLT 2](https://github.com/lightning/bolts/blob/master/02-peer-protocol.md)) and skim the headings. You do not need to implement it.
""",
        "quiz": [
            {
                "prompt": "LND's contribution guidelines tell new contributors to start with:",
                "choices": [
                    "A large refactor of htlcswitch",
                    "Issue triage and pull-request review",
                    "Changing mainnet fee policy",
                    "Opening several typo pull requests",
                ],
                "answer": 1,
                "explanation": "The guidelines say new contributors should start with triage and reviews, and that trivial pull requests waste maintainer time.",
            },
            {
                "prompt": "LDK's contributing guide asks that each commit:",
                "choices": [
                    "Mix formatting and behaviour so the diff is shorter",
                    "Compile and pass tests on its own",
                    "Skip rustfmt until merge",
                    "Change the BOLTs if a test fails",
                ],
                "answer": 1,
                "explanation": "The guide says each commit should compile and pass tests so tools such as git bisect keep working.",
            },
        ],
    },
    {
        "id": "start-reviewing-prs",
        "path_id": "start-here",
        "title": "Reviewing pull requests",
        "order": 6,
        "summary": "How to review a Bitcoin or Lightning pull request without pretending you ran tests you skipped.",
        "concepts": ["code review", "ACK", "NACK", "tested", "review club"],
        "keywords": [
            "review",
            "reviewing",
            "ack",
            "nack",
            "code review",
            "pull request review",
        ],
        "sources": [
            {
                "title": "Bitcoin Core contributing guide — peer review",
                "url": "https://github.com/bitcoin/bitcoin/blob/master/CONTRIBUTING.md#peer-review",
            },
            {
                "title": "Bitcoin Core PR Review Club",
                "url": "https://bitcoincore.reviews/",
            },
            {
                "title": "LND review guide",
                "url": "https://github.com/lightningnetwork/lnd/blob/master/docs/review.md",
            },
            {
                "title": "LDK contributing guide — peer review",
                "url": "https://github.com/lightningdevkit/rust-lightning/blob/main/CONTRIBUTING.md#peer-review",
            },
            {
                "title": "Jon Atack — How to review Bitcoin Core PRs",
                "url": "https://github.com/jonatack/bitcoin-development/blob/master/how-to-review-bitcoin-core-prs.md",
            },
        ],
        "body": """Review is the scarce resource. A careful review is a contribution even if you never open a pull request of your own.

**Bitcoin Core.** Anyone may review. Conceptual review uses `Concept ACK` / `Concept NACK` and `Approach ACK` / `Approach NACK`. A NACK needs a reason. Code review begins with `ACK <commit>` of the branch tip you actually reviewed, plus how you reviewed it. Say whether you tested the code. A `nit` is a trivial, often non-blocking comment. Source: [CONTRIBUTING.md peer review](https://github.com/bitcoin/bitcoin/blob/master/CONTRIBUTING.md#peer-review). Practise on [PR Review Club](https://bitcoincore.reviews/). Jon Atack's [review guide](https://github.com/jonatack/bitcoin-development/blob/master/how-to-review-bitcoin-core-prs.md) is a widely cited walkthrough; the repository contributing guide still wins if they differ.

**LND.** The [review guide](https://github.com/lightningnetwork/lnd/blob/master/docs/review.md) says to pick a pull request that fits your experience, prefer `good first review` when you are new, compile the code, run the unit tests for the changed area, and keep logs of what you ran. Review commit by commit. Propose specific extra tests rather than "needs more tests".

**LDK.** Review the concept before style. Anyone may comment. Source: [CONTRIBUTING.md peer review](https://github.com/lightningdevkit/rust-lightning/blob/main/CONTRIBUTING.md#peer-review).

A review you can stand behind:

1. Restate the pull request goal in one sentence.
2. Check out the commit you are reviewing. Record the hash.
3. Build, if the project is one you can build. Run the tests that cover the change.
4. Read the diff. Ask what happens on the error path, not only the happy path.
5. Separate blocking issues from nits.
6. Write the review in your own words. Do not paste an AI review. If you used a tool, say so and add your own judgement.
7. Do not ACK a commit you did not read. OSMA will not ACK for you.

### Exercise

1. Join or read a recent [PR Review Club](https://bitcoincore.reviews/) session. Write the question the host asked and your answer after reading the notes.
2. Check out one open pull request from LND `good first review` or from Bitcoin Core. Record the commit hash.
3. Write a draft review with: goal, what you ran, one blocking question or "none found", and one nit. Do not post it until you have actually read the diff. If you post it, keep the same honesty about what you tested.
4. Read Bitcoin Core's definitions of Concept ACK and ACK again. Circle which one your draft is.
""",
        "quiz": [
            {
                "prompt": "On Bitcoin Core, an ACK should name:",
                "choices": [
                    "Only the pull request number",
                    "The commit you reviewed, and how you reviewed it",
                    "The author's username and nothing else",
                    "A promise to merge",
                ],
                "answer": 1,
                "explanation": "CONTRIBUTING.md says a code review begins with ACK BRANCH_COMMIT and a description of how the review was done.",
            },
            {
                "prompt": "If you did not run the tests, your review should:",
                "choices": [
                    "Claim you tested the code so the review looks stronger",
                    "Say that you reviewed the code and did not test it",
                    "Stay silent about testing",
                    "Ask OSMA to ACK the diff",
                ],
                "answer": 1,
                "explanation": "Bitcoin Core review language distinguishes 'I have tested the code' from 'I have not tested the code, but I have reviewed it'.",
            },
        ],
    },
]
