import { expect, test } from "vitest";
import { createSourceFiles } from "./in-memory-project.ts";
import { findRepeatedSwitches } from "./repeated-switches.ts";

const LOCALE = "export type Locale = 'en' | 'de' | 'ar';";

test("flags a second switch over the same union", () => {
  const files = createSourceFiles({
    "/locale.ts": LOCALE,
    "/a.ts":
      "import type { Locale } from './locale';\nexport const dirOf = (l: Locale) => { switch (l) { case 'ar': return 'rtl'; default: return 'ltr'; } };",
    "/b.ts":
      "import type { Locale } from './locale';\nexport const nameOf = (l: Locale) => { switch (l) { case 'en': return 'English'; default: return 'Other'; } };",
  });
  expect(findRepeatedSwitches(files)).toHaveLength(1);
});

test("counts an if/else-if chain on the union as a switch", () => {
  const files = createSourceFiles({
    "/locale.ts": LOCALE,
    "/a.ts":
      "import type { Locale } from './locale';\nexport const a = (l: Locale) => { switch (l) { case 'ar': return 1; default: return 2; } };\nexport const b = (l: Locale) => { if (l === 'en') { return 1; } else if (l === 'de') { return 2; } return 3; };",
  });
  expect(findRepeatedSwitches(files)).toHaveLength(1);
});

test("allows one switch per union and switches on plain strings", () => {
  const files = createSourceFiles({
    "/locale.ts": LOCALE,
    "/a.ts":
      "import type { Locale } from './locale';\nexport const a = (l: Locale) => { switch (l) { case 'ar': return 1; default: return 2; } };\nexport const b = (s: string) => { switch (s) { case 'x': return 1; default: return 2; } };\nexport const c = (s: string) => { switch (s) { case 'y': return 1; default: return 2; } };",
  });
  expect(findRepeatedSwitches(files)).toEqual([]);
});
