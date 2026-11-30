import { expect, test } from "vitest";
import { countReadingMinutes } from "./reading-time.ts";

test("counts about 230 words a minute and never less than one minute", () => {
  expect(countReadingMinutes("word ".repeat(460))).toBe(2);
  expect(countReadingMinutes("word ".repeat(461))).toBe(3);
  expect(countReadingMinutes("")).toBe(1);
});

test("leaves code blocks out of the count", () => {
  expect(
    countReadingMinutes(`${"word ".repeat(230)}\n\`\`\`go\n${"x := 1\n".repeat(500)}\`\`\``),
  ).toBe(1);
});
