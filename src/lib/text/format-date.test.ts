import { expect, test } from "vitest";
import { formatMonthYear } from "./format-date.ts";

test("formats month and year per language with Latin digits", () => {
  const date = new Date("2026-07-16");
  expect(formatMonthYear(date, "en")).toBe("July 2026");
  expect(formatMonthYear(date, "de")).toBe("Juli 2026");
  expect(formatMonthYear(date, "ar")).toContain("2026");
});
