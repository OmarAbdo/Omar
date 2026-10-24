import type { Branded } from "../types/branded.ts";

/** A root-relative path on this site, such as "/de/" or "/Omar-Abdou-CV.pdf". */
export type SitePath = Branded<string, "SitePath">;

const isSitePath = (candidate: string): candidate is SitePath => /^\/(?!\/)\S*$/u.test(candidate);

export const parseSitePath = (candidate: string): SitePath => {
  if (isSitePath(candidate)) return candidate;
  throw new Error(`Not a root-relative path: ${candidate}`);
};
