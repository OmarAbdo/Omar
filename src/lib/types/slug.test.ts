import { expect, test } from "vitest";
import { parseSlug } from "./slug.ts";

test("accepts lowercase words joined by single hyphens", () => {
  expect(parseSlug("raft-part-1-why-consensus-is-hard")).toBe("raft-part-1-why-consensus-is-hard");
  expect(() => parseSlug("Raft")).toThrow();
  expect(() => parseSlug("raft--part")).toThrow();
  expect(() => parseSlug("../etc")).toThrow();
});
