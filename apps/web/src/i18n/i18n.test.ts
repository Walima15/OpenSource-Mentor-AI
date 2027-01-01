import assert from "node:assert/strict";
import test from "node:test";

import { bem } from "./bem.ts";
import { en } from "./en.ts";
import { nya } from "./nya.ts";
import { START_HERE_DRAFT_NOTE, startHereBem, startHereNya } from "./startHere.ts";

const START_HERE = [
  "start-bitcoin-basics",
  "start-build-bitcoin-core",
  "start-good-first-issues",
  "start-bitcoin-core-pr",
  "start-lightning-contribution",
  "start-reviewing-prs",
];

test("english, bemba, and nyanja cover the same UI keys", () => {
  const keys = Object.keys(en).sort();
  assert.deepEqual(Object.keys(bem).sort(), keys);
  assert.deepEqual(Object.keys(nya).sort(), keys);
});

test("bemba and nyanja files are marked as drafts", () => {
  assert.match(bem.draftBanner, /DRAFT|draft/i);
  assert.match(nya.draftBanner, /DRAFT|draft/i);
  assert.match(bem.draftFileNote, /native-speaker review/);
  assert.match(nya.draftFileNote, /native-speaker review/);
  assert.match(START_HERE_DRAFT_NOTE, /native-speaker review/);
});

test("start-here drafts exist for every lesson and stay labelled", () => {
  for (const id of START_HERE) {
    assert.ok(startHereBem[id], id);
    assert.ok(startHereNya[id], id);
    assert.match(startHereBem[id].body, /DRAFT/);
    assert.match(startHereNya[id].body, /DRAFT/);
    assert.match(startHereBem[id].body, /native speaker reviews this draft/);
    assert.match(startHereNya[id].body, /native speaker reviews this draft/);
  }
});
