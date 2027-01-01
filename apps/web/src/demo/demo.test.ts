import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import test from "node:test";
import { fileURLToPath } from "node:url";

import { guideReply } from "./guide.ts";
import { demoWorkspaceId, isDemoMode } from "./mode.ts";
import { sampleFile, sampleTree } from "./sampleWorkspace.ts";

const content = JSON.parse(
  readFileSync(fileURLToPath(new URL("./content.json", import.meta.url)), "utf8"),
) as {
  paths: { id: string; lessons: { id: string }[] }[];
  lessons: Record<string, { quiz: { answer?: number }[]; body: string }>;
  quizzes: Record<string, { answer: number }[]>;
};

test("demo mode flag is off unless the public env is set", () => {
  assert.equal(isDemoMode(), process.env.NEXT_PUBLIC_OSMA_DEMO === "true");
});

test("demo snapshot includes the start-here path and hides public quiz answers", () => {
  const start = content.paths.find((path) => path.id === "start-here");
  assert.ok(start);
  assert.equal(start?.lessons.length, 6);
  assert.equal(content.lessons["start-bitcoin-basics"].quiz[0].answer, undefined);
  assert.equal(typeof content.quizzes["start-bitcoin-basics"][0].answer, "number");
});

test("demo workspace ids and sample files are labelled", () => {
  assert.equal(demoWorkspaceId("bitcoin-core"), "demo-bitcoin-core");
  const sample = sampleFile("bitcoin-core", "SAMPLE.txt");
  assert.ok(sample?.text.includes("not a clone"));
  assert.ok(sampleTree("ldk").length > 0);
  assert.match(content.lessons["start-build-bitcoin-core"].body, /cmake -B build/);
});

test("demo guide mode answers from the sample curriculum", () => {
  const reply = guideReply("How do I build Bitcoin Core?");
  assert.match(reply.content, /Hosted demo/);
  assert.match(reply.content, /cmake -B build/);
  const utxo = guideReply("Explain UTXOs");
  assert.match(utxo.content, /UTXO/i);
});
