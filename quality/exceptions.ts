import { readFileSync } from "node:fs";

interface EslintException {
  readonly rule: string;
  readonly files: readonly string[];
  readonly reason: string;
}

interface LocatedException {
  readonly rule: string;
  readonly file: string;
  readonly reason: string;
}

interface HistoryException {
  readonly files: readonly [string, string];
  readonly reason: string;
}

interface Exceptions {
  readonly eslint: readonly EslintException[];
  readonly structure: readonly LocatedException[];
  readonly history: readonly HistoryException[];
}

const isExceptions = (candidate: unknown): candidate is Exceptions =>
  typeof candidate === "object" &&
  candidate !== null &&
  ["eslint", "structure", "history"].every((key) => key in candidate);

const hasReasons = (exceptions: Exceptions): boolean =>
  [...exceptions.eslint, ...exceptions.structure, ...exceptions.history].every(
    (exception) => exception.reason.trim().length > 0,
  );

export const readExceptions = (): Exceptions => {
  const parsed: unknown = JSON.parse(
    readFileSync(new URL("exceptions.json", import.meta.url), "utf8"),
  );
  if (!isExceptions(parsed) || !hasReasons(parsed)) {
    throw new Error("quality/exceptions.json is malformed or has an exception without a reason.");
  }
  return parsed;
};
