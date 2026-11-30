import { expect, test } from "vitest";
import { findCoupledPairs, isScatteredChange, readModule } from "./change-coupling.ts";

const repeat = <Entry>(entry: Entry, times: number): readonly Entry[] =>
  Array.from({ length: times }, () => entry);

test("flags two files in different modules that change together most of the time", () => {
  const commits = [
    ...repeat(["src/lib/seo/head.ts", "src/lib/i18n/paths.ts"], 5),
    ["src/lib/seo/head.ts"],
  ];
  expect(findCoupledPairs(commits)).toEqual([
    { files: ["src/lib/i18n/paths.ts", "src/lib/seo/head.ts"], shared: 5, share: 1 },
  ]);
});

test("ignores pairs inside one module, content files, tests and rare pairs", () => {
  const commits = [
    ...repeat(["src/lib/seo/head.ts", "src/lib/seo/json-ld.ts"], 6),
    ...repeat(["src/components/home/Hero.astro", "src/content/home/en.ts"], 6),
    ...repeat(["src/lib/seo/head.ts", "src/lib/seo/head.test.ts", "src/lib/i18n/paths.test.ts"], 6),
    ...repeat(["src/lib/a/x.ts", "src/lib/b/y.ts"], 4),
  ];
  expect(findCoupledPairs(commits)).toEqual([]);
});

test("a change touching four logic modules is scattered, three is fine", () => {
  const three = ["src/lib/a/x.ts", "src/lib/b/x.ts", "src/lib/c/x.ts", "src/components/X.astro"];
  expect(isScatteredChange(three)).toBe(false);
  expect(isScatteredChange([...three, "src/lib/d/x.ts"])).toBe(true);
});

test("a module is the first three path segments", () => {
  expect(readModule("src/lib/i18n/paths.ts")).toBe("src/lib/i18n");
});
