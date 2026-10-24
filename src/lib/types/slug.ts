import type { Branded } from "./branded.ts";

/** A URL segment such as "raft-part-1-why-consensus-is-hard". */
export type Slug = Branded<string, "Slug">;

const isSlug = (candidate: string): candidate is Slug =>
  /^[a-z0-9]+(?:-[a-z0-9]+)*$/u.test(candidate);

export const parseSlug = (candidate: string): Slug => {
  if (isSlug(candidate)) return candidate;
  throw new Error(`Not a slug: ${candidate}`);
};
