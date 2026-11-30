import { expect, test } from "vitest";
import { createSourceFiles } from "./in-memory-project.ts";
import { findWideInterfaceUse } from "./interface-usage.ts";

const PAGE =
  "interface Page { title: string; description: string; path: string; locale: string }\n";

test("flags a function that reads one of four members", () => {
  const files = createSourceFiles({
    "/a.ts": `${PAGE}export const titleOf = (page: Page) => page.title;`,
  });
  expect(findWideInterfaceUse(files)).toHaveLength(1);
});

test("flags a destructured parameter that picks one of four members", () => {
  const files = createSourceFiles({
    "/a.ts": `${PAGE}export const titleOf = ({ title }: Page) => title;`,
  });
  expect(findWideInterfaceUse(files)).toHaveLength(1);
});

test("ignores inline callbacks whose parameter type is inferred", () => {
  const files = createSourceFiles({
    "/a.ts": `${PAGE}declare const pages: Page[];
export const titles = pages.map((page) => page.title);`,
  });
  expect(findWideInterfaceUse(files)).toEqual([]);
});

test("allows reading half or more, and values passed on whole", () => {
  const files = createSourceFiles({
    "/a.ts": `${PAGE}export const head = (page: Page) => page.title + page.description;\nexport const save = (page: Page) => JSON.stringify(page);`,
  });
  expect(findWideInterfaceUse(files)).toEqual([]);
});
