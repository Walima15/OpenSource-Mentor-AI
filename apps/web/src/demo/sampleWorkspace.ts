/**
 * Read-only sample trees for the hosted demo IDE.
 * These files are teaching samples. They are not a clone of the upstream repositories.
 */

export type SampleFile = { path: string; text: string };

const BITCOIN_CORE: SampleFile[] = [
  {
    path: "SAMPLE.txt",
    text: `OSMA hosted demo — sample, read-only IDE
This is not a clone of https://github.com/bitcoin/bitcoin
Files here are short teaching notes so you can try the workspace UI.
Build Bitcoin Core on your own machine. Follow doc/build-unix.md in the real repository.
`,
  },
  {
    path: "doc/build-unix.md",
    text: `# Sample notes: building Bitcoin Core

These notes summarise the official Unix build. The repository file wins:
https://github.com/bitcoin/bitcoin/blob/master/doc/build-unix.md

On Debian or Ubuntu the documented required packages plus SQLite are:

    sudo apt-get install build-essential cmake python3 libboost-dev libsqlite3-dev

Then:

    git clone https://github.com/bitcoin/bitcoin.git
    cd bitcoin
    cmake -B build
    cmake --build build -j$(nproc)
    ctest --test-dir build

This demo cannot run those commands.
`,
  },
  {
    path: "CONTRIBUTING.md",
    text: `# Sample notes: contributing to Bitcoin Core

Read the real guide:
https://github.com/bitcoin/bitcoin/blob/master/CONTRIBUTING.md

- Reviewing and testing are the recommended first contribution.
- Fork, create a topic branch, commit, push, open a pull request.
- Prefix the pull request title with the area (doc:, test:, rpc:, wallet:, …).
- ACK names the commit you reviewed. Concept ACK is not a code review.
- Read the AI policy: https://github.com/bitcoin/bitcoin/blob/master/doc/AI_POLICY.md

The good first issue label was removed from bitcoin/bitcoin. Do not wait for it.
`,
  },
  {
    path: "src/validation.cpp",
    text: `// SAMPLE FILE — not Bitcoin Core source.
// A real clone contains src/validation.cpp, which connects blocks and
// transactions to the chainstate. Open the official repository to read it:
// https://github.com/bitcoin/bitcoin/blob/master/src/validation.cpp
//
// This demo file exists so the editor, search, and "explain this file"
// path have something to show without downloading the node.

namespace sample {
// Connecting a block is consensus work. Do not start here.
}
`,
  },
  {
    path: "test/functional/wallet_basic.py",
    text: `# SAMPLE FILE — not the Bitcoin Core functional test.
# After a real build, a typical first functional test is:
#   build/test/functional/test_runner.py wallet_basic.py
# Confirm the path in:
#   https://github.com/bitcoin/bitcoin/blob/master/test/README.md
print("sample: run the real test_runner against a built tree")
`,
  },
];

const RUST_BITCOIN: SampleFile[] = [
  {
    path: "SAMPLE.txt",
    text: `OSMA hosted demo — sample, read-only IDE
This is not a clone of https://github.com/rust-bitcoin/rust-bitcoin
`,
  },
  {
    path: "README.md",
    text: `# Sample notes: rust-bitcoin

Official repository: https://github.com/rust-bitcoin/rust-bitcoin

Typical local check:

    git clone https://github.com/rust-bitcoin/rust-bitcoin.git
    cd rust-bitcoin
    cargo test

Good first issues (label may change):
https://github.com/rust-bitcoin/rust-bitcoin/labels/good%20first%20issue
`,
  },
  {
    path: "bitcoin/src/blockdata/transaction.rs",
    text: `// SAMPLE FILE — not rust-bitcoin source.
// Transactions, inputs, and outputs live in the real crate.
// https://github.com/rust-bitcoin/rust-bitcoin
`,
  },
];

const BDK: SampleFile[] = [
  {
    path: "SAMPLE.txt",
    text: `OSMA hosted demo — sample, read-only IDE
This is not a clone of https://github.com/bitcoindevkit/bdk
`,
  },
  {
    path: "README.md",
    text: `# Sample notes: BDK

Official repository: https://github.com/bitcoindevkit/bdk

    git clone https://github.com/bitcoindevkit/bdk.git
    cd bdk
    cargo test

Good first issues:
https://github.com/bitcoindevkit/bdk/labels/good%20first%20issue
`,
  },
];

const LDK: SampleFile[] = [
  {
    path: "SAMPLE.txt",
    text: `OSMA hosted demo — sample, read-only IDE
This is not a clone of https://github.com/lightningdevkit/rust-lightning
`,
  },
  {
    path: "CONTRIBUTING.md",
    text: `# Sample notes: LDK

Official contributing guide:
https://github.com/lightningdevkit/rust-lightning/blob/main/CONTRIBUTING.md

    git clone https://github.com/lightningdevkit/rust-lightning.git
    cd rust-lightning
    cargo test

Start small. Channel state-machine bugs can lose funds.
`,
  },
  {
    path: "lightning/src/ln/channel.rs",
    text: `// SAMPLE FILE — not LDK source.
// The channel state machine lives in the real tree under lightning/src/ln/.
// https://github.com/lightningdevkit/rust-lightning
`,
  },
];

export const SAMPLE_TREES: Record<string, SampleFile[]> = {
  "bitcoin-core": BITCOIN_CORE,
  "rust-bitcoin": RUST_BITCOIN,
  bdk: BDK,
  ldk: LDK,
};

export function sampleTree(slug: string): SampleFile[] {
  return SAMPLE_TREES[slug] ?? [];
}

export function sampleFile(slug: string, path: string): SampleFile | undefined {
  return sampleTree(slug).find((file) => file.path === path);
}
