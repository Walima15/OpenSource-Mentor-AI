/**
 * Start-here lesson overlays.
 * English bodies live in the curriculum. Bemba and Nyanja entries are drafts.
 */

export type LessonOverlay = {
  title: string;
  summary: string;
  body: string;
};

export const START_HERE_DRAFT_NOTE =
  "DRAFT — pending native-speaker review. Not reviewed by a native speaker.";

export const startHereBem: Record<string, LessonOverlay> = {
  "start-bitcoin-basics": {
    title: "Ifya Bitcoin ku ba developer",
    summary: "Ifyo umuntu wa contribution afwile ukwishiba ilyo talati a BOMBA mu codebase ya Bitcoin.",
    body: `DRAFT — pending native-speaker review.

Ichi sambililo lilondolola UTXO, transaction, block, na consensus. Ama source ya English e yo mulekonka:
- https://bitcoin.org/bitcoin.pdf
- https://developer.bitcoin.org/devguide/

Exercise: belengeni whitepaper, moneni transaction imo pa explorer, elyo muchite quiz.

English text remains the source of truth until a native speaker reviews this draft.`,
  },
  "start-build-bitcoin-core": {
    title: "Ukubaka Bitcoin Core",
    summary: "Clone, dependencies, CMake, na tests.",
    body: `DRAFT — pending native-speaker review.

Konkeni https://github.com/bitcoin/bitcoin/blob/master/doc/build-unix.md

    sudo apt-get install build-essential cmake python3 libboost-dev libsqlite3-dev
    git clone https://github.com/bitcoin/bitcoin.git
    cd bitcoin
    cmake -B build
    cmake --build build -j$(nproc)
    ctest --test-dir build

English text remains the source of truth until a native speaker reviews this draft.`,
  },
  "start-good-first-issues": {
    title: "Ukusanga imilimo ya kutendeka",
    summary: "Labels, review, na ifyo Bitcoin Core alanda nomba.",
    body: `DRAFT — pending native-speaker review.

Bitcoin Core yalifumyapo label ya good first issue. CONTRIBUTING.md ilanda ukuti review na testing e nshila ya kutendeka.
https://github.com/bitcoin/bitcoin/blob/master/CONTRIBUTING.md
https://bitcoincore.reviews/

English text remains the source of truth until a native speaker reviews this draft.`,
  },
  "start-bitcoin-core-pr": {
    title: "Pull request ya ntanshi pali Bitcoin Core",
    summary: "Fork, tests, docs, na etiquette.",
    body: `DRAFT — pending native-speaker review.

Konkeni CONTRIBUTING.md na AI policy. Muleumfwa change yenu. Tamufwile ukutuma AI comments ku ba review.
https://github.com/bitcoin/bitcoin/blob/master/CONTRIBUTING.md
https://github.com/bitcoin/bitcoin/blob/master/doc/AI_POLICY.md

English text remains the source of truth until a native speaker reviews this draft.`,
  },
  "start-lightning-contribution": {
    title: "Contribution ya ntanshi pali LND nangu LDK",
    summary: "Build, review, na BOLTs.",
    body: `DRAFT — pending native-speaker review.

LND:
    git clone https://github.com/lightningnetwork/lnd
    cd lnd
    make install
https://github.com/lightningnetwork/lnd/blob/master/docs/INSTALL.md

LDK:
    git clone https://github.com/lightningdevkit/rust-lightning.git
    cd rust-lightning
    cargo test

English text remains the source of truth until a native speaker reviews this draft.`,
  },
  "start-reviewing-prs": {
    title: "Ukupituluka pull requests",
    summary: "ACK, testing, na ukulanda icine pa ifyo mwacitile.",
    body: `DRAFT — pending native-speaker review.

ACK ifwile ukulumbula commit iyo mwapitilwike. Mwilande ukuti mwacitile tests nga tamwacitile.
https://github.com/bitcoin/bitcoin/blob/master/CONTRIBUTING.md
https://github.com/lightningnetwork/lnd/blob/master/docs/review.md

English text remains the source of truth until a native speaker reviews this draft.`,
  },
};

export const startHereNya: Record<string, LessonOverlay> = {
  "start-bitcoin-basics": {
    title: "Zoyambira za Bitcoin kwa opanga mapulogalamu",
    summary: "Zomwe wopereka ayenera kudziwa asanagwire codebase ya Bitcoin.",
    body: `DRAFT — pending native-speaker review.

Phunziro ili likufotokoza UTXO, transaction, block, ndi consensus. Gwiritsani ntchito magwero a Chingelezi:
- https://bitcoin.org/bitcoin.pdf
- https://developer.bitcoin.org/devguide/

English text remains the source of truth until a native speaker reviews this draft.`,
  },
  "start-build-bitcoin-core": {
    title: "Kumanga Bitcoin Core",
    summary: "Clone, dependencies, CMake, ndi mayeso.",
    body: `DRAFT — pending native-speaker review.

Tsatirani https://github.com/bitcoin/bitcoin/blob/master/doc/build-unix.md

    sudo apt-get install build-essential cmake python3 libboost-dev libsqlite3-dev
    git clone https://github.com/bitcoin/bitcoin.git
    cd bitcoin
    cmake -B build
    cmake --build build -j$(nproc)
    ctest --test-dir build

English text remains the source of truth until a native speaker reviews this draft.`,
  },
  "start-good-first-issues": {
    title: "Kupeza ntchito yoyambira",
    summary: "Labels, review, ndi zomwe Bitcoin Core akunena tsopano.",
    body: `DRAFT — pending native-speaker review.

Bitcoin Core anachotsa label ya good first issue. CONTRIBUTING.md amalimbikitsa review ndi testing.
https://github.com/bitcoin/bitcoin/blob/master/CONTRIBUTING.md
https://bitcoincore.reviews/

English text remains the source of truth until a native speaker reviews this draft.`,
  },
  "start-bitcoin-core-pr": {
    title: "Pull request yoyamba pa Bitcoin Core",
    summary: "Fork, mayeso, docs, ndi mwambo.",
    body: `DRAFT — pending native-speaker review.

Tsatirani CONTRIBUTING.md ndi AI policy. Muyenera kumvetsetsa kusintha kwanu.
https://github.com/bitcoin/bitcoin/blob/master/CONTRIBUTING.md
https://github.com/bitcoin/bitcoin/blob/master/doc/AI_POLICY.md

English text remains the source of truth until a native speaker reviews this draft.`,
  },
  "start-lightning-contribution": {
    title: "Chopereka choyamba pa LND kapena LDK",
    summary: "Build, review, ndi BOLTs.",
    body: `DRAFT — pending native-speaker review.

LND:
    git clone https://github.com/lightningnetwork/lnd
    cd lnd
    make install

LDK:
    git clone https://github.com/lightningdevkit/rust-lightning.git
    cd rust-lightning
    cargo test

English text remains the source of truth until a native speaker reviews this draft.`,
  },
  "start-reviewing-prs": {
    title: "Kuwunika pull requests",
    summary: "ACK, mayeso, ndi kunena zoona zomwe mwachita.",
    body: `DRAFT — pending native-speaker review.

ACK iyenera kutchula commit yomwe mudawunika. Musamanene kuti mwayesa ngati simunatero.
https://github.com/bitcoin/bitcoin/blob/master/CONTRIBUTING.md
https://github.com/lightningnetwork/lnd/blob/master/docs/review.md

English text remains the source of truth until a native speaker reviews this draft.`,
  },
};
