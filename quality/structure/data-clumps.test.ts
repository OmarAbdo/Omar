import { expect, test } from "vitest";
import { findDataClumps } from "./data-clumps.ts";
import { createSourceFiles } from "./in-memory-project.ts";

test("flags the same three fields declared in two shapes", () => {
  const files = createSourceFiles({
    "/a.ts": "interface Invoice { street: string; city: string; zip: string; total: number }",
    "/b.ts": "interface Customer { street: string; city: string; zip: string; name: string }",
  });
  expect(findDataClumps(files).map((finding) => finding.message)).toEqual([
    expect.stringContaining("{city: string, street: string, zip: string}"),
  ]);
});

test("flags three parameters that also form an interface", () => {
  const files = createSourceFiles({
    "/a.ts":
      "interface Range { start: number; end: number; step: number }\nconst walk = (start: number, end: number, step: number) => start + end + step;",
  });
  expect(findDataClumps(files)).toHaveLength(1);
});

test("ignores two shared fields and fields with different types", () => {
  const files = createSourceFiles({
    "/a.ts":
      "interface A { street: string; city: string; zip: number }\ninterface B { street: string; city: string; zip: string }",
  });
  expect(findDataClumps(files)).toEqual([]);
});
