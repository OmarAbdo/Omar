import { expect, test } from "vitest";
import { parseSitePath } from "./site-path.ts";

test("accepts root-relative paths", () => {
  expect(parseSitePath("/")).toBe("/");
  expect(parseSitePath("/projects/crystal/")).toBe("/projects/crystal/");
  expect(parseSitePath("/Omar-Abdou-CV.pdf")).toBe("/Omar-Abdou-CV.pdf");
});

test("rejects relative, protocol-relative and absolute paths", () => {
  expect(() => parseSitePath("projects/")).toThrow();
  expect(() => parseSitePath("//evil.example/")).toThrow();
  expect(() => parseSitePath("https://omar-abdo.com/")).toThrow();
});
