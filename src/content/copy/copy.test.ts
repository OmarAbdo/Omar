import { expect, test } from "vitest";
import { LOCALES } from "../../lib/i18n/locale.ts";
import { readCopy } from "./index.ts";

const listStrings = (value: unknown): readonly string[] => {
  if (typeof value === "string") return [value];
  if (typeof value !== "object" || value === null) return [];
  return Object.values(value).flatMap(listStrings);
};

test.each(LOCALES)(
  "%s copy avoids the AI tells Persona bans (em dashes, exclamation marks)",
  (locale) => {
    const offending = listStrings(readCopy(locale)).filter(
      (text) => text.includes("—") || text.includes("!"),
    );
    expect(offending).toEqual([]);
  },
);

test.each(LOCALES)("%s copy has no empty strings", (locale) => {
  expect(listStrings(readCopy(locale)).filter((text) => text.trim().length === 0)).toEqual([]);
});

test.each(LOCALES)("%s home meta fits search results", (locale) => {
  const { title, description } = readCopy(locale).home.meta;
  expect(title.length).toBeLessThanOrEqual(60);
  expect(description.length).toBeGreaterThanOrEqual(70);
  expect(description.length).toBeLessThanOrEqual(160);
});

test("every language shows the same figures", () => {
  const figures = LOCALES.map((locale) => readCopy(locale).home.figures).map(({ entries }) =>
    entries.map((entry) => entry.figure),
  );
  expect(new Set(figures.map((list) => list.join("|"))).size).toBe(1);
});
