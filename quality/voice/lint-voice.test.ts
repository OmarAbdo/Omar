import { expect, test } from "vitest";
import { extractProse, lintVoice } from "./lint-voice.ts";

const listRules = (text: string): readonly string[] =>
  lintVoice(extractProse(text)).map((problem) => problem.rule);

test("flags banned words, phrases, hooks, dashes and exclamation marks", () => {
  expect(listRules("We leverage a robust stack.")).toEqual(["word:leverage", "word:robust"]);
  expect(listRules("At its core, this is simple.")).toEqual(["phrase:at its core"]);
  expect(listRules("Let's dive in.")).toEqual(["pattern:lets-verb"]);
  expect(listRules("Raft — the algorithm")).toEqual(["pattern:dash"]);
  expect(listRules("It works!")).toEqual(["pattern:exclamation"]);
  expect(listRules("Built with HQ and Persona.")).toEqual([
    "pattern:private-project",
    "pattern:private-project",
  ]);
});

test("allows plain writing, words that only contain a banned word, and code", () => {
  expect(listRules("I built Crystal in Go. zenAdmin hired me in 2023.")).toEqual([]);
  expect(listRules("Check `if (a !== b)` first.\n\n```go\nx := !ok // robust\n```\n")).toEqual([]);
  expect(
    listRules("![A diagram](/images/raft.svg) and [the paper](https://raft.github.io/robust)"),
  ).toEqual([]);
});
