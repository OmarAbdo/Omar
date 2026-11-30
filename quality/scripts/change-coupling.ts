import { execFileSync } from "node:child_process";
import { existsSync } from "node:fs";
import { readExceptions } from "../exceptions.ts";
import {
  findCoupledPairs,
  isScatteredChange,
  listTouchedLogicModules,
} from "../history/change-coupling.ts";

const runGit = (args: readonly string[]): string => execFileSync("git", args, { encoding: "utf8" });

const listCommits = (): readonly (readonly string[])[] =>
  runGit(["log", "--no-merges", "--name-only", "--format=%x00"])
    .split("\0")
    .map((block) => block.split("\n").filter((line) => line.trim().length > 0 && existsSync(line)));

const listModifiedFiles = (): readonly string[] => {
  const base = runGit(["merge-base", "origin/main", "HEAD"]).trim();
  // Only edits to existing files count: creating a module is not shotgun surgery, editing four is.
  return runGit(["diff", "--name-only", "--diff-filter=M", base, "HEAD"])
    .split(/\r?\n/u)
    .filter(Boolean);
};

const isExcepted = (files: readonly string[]): boolean =>
  readExceptions().history.some((exception) =>
    exception.files.every((file) => files.includes(file)),
  );

const coupled = findCoupledPairs(listCommits()).filter((pair) => !isExcepted(pair.files));
const changed = listModifiedFiles();
const isScattered = isScatteredChange(changed);

console.log(
  coupled
    .map(
      (pair) =>
        `shotgun-surgery  ${pair.files.join(" + ")} changed together in ${String(pair.shared)} commits`,
    )
    .join("\n") || "history: no coupled files",
);
console.log(
  isScattered
    ? `shotgun-surgery  this change touches ${listTouchedLogicModules(changed).join(", ")}`
    : "change: focused",
);
process.exit(coupled.length > 0 || isScattered ? 1 : 0);
