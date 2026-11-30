import { expect, test } from "vitest";
import { isAbsoluteUrl, parseAbsoluteUrl } from "./absolute-url.ts";

test("accepts http and https URLs", () => {
  expect(parseAbsoluteUrl("https://omar-abdo.com/de/")).toBe("https://omar-abdo.com/de/");
  expect(isAbsoluteUrl("http://localhost:4321")).toBe(true);
});

test("rejects relative paths, other schemes and whitespace", () => {
  expect(() => parseAbsoluteUrl("/de/")).toThrow();
  expect(isAbsoluteUrl("javascript:alert(1)")).toBe(false);
  expect(isAbsoluteUrl("mailto:omar@example.com")).toBe(false);
  expect(isAbsoluteUrl("https://exa mple.com")).toBe(false);
});
