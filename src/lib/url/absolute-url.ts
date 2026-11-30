import type { Branded } from "../types/branded.ts";

export type AbsoluteUrl = Branded<string, "AbsoluteUrl">;

export const isAbsoluteUrl = (candidate: string): candidate is AbsoluteUrl =>
  /^https?:\/\/\S+$/u.test(candidate);

export const parseAbsoluteUrl = (candidate: string): AbsoluteUrl => {
  if (isAbsoluteUrl(candidate)) return candidate;
  throw new Error(`Not an absolute URL: ${candidate}`);
};
