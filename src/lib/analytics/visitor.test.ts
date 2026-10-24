import { expect, test } from "vitest";
import { classifyDevice, hashVisitor, isBot } from "./visitor.ts";

const CHROME =
  "Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/141.0 Safari/537.36";
const IPHONE =
  "Mozilla/5.0 (iPhone; CPU iPhone OS 18_0 like Mac OS X) AppleWebKit/605.1.15 Mobile/15E148";

test("recognises crawlers, headless browsers and link previews", () => {
  expect(isBot("Mozilla/5.0 (compatible; Googlebot/2.1; +http://www.google.com/bot.html)")).toBe(
    true,
  );
  expect(isBot("Mozilla/5.0 HeadlessChrome/141.0")).toBe(true);
  expect(isBot("LinkedInBot/1.0")).toBe(true);
  expect(isBot("")).toBe(true);
  expect(isBot(CHROME)).toBe(false);
});

test("tells phones from desktops", () => {
  expect(classifyDevice(IPHONE)).toBe("mobile");
  expect(classifyDevice(CHROME)).toBe("desktop");
});

test("the visitor hash is stable within a day's salt and changes with it", async () => {
  const first = await hashVisitor("salt-a", "203.0.113.7", CHROME);
  expect(await hashVisitor("salt-a", "203.0.113.7", CHROME)).toBe(first);
  expect(await hashVisitor("salt-b", "203.0.113.7", CHROME)).not.toBe(first);
  expect(first).toMatch(/^[0-9a-f]{16}$/u);
  expect(first).not.toContain("203");
});
