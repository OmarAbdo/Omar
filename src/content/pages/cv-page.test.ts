import { expect, test } from "vitest";
import { buildCvFrame } from "./cv-page.ts";

test("the CV is one English page for every market", () => {
  const { head } = buildCvFrame();
  expect(head.canonicalUrl).toBe("https://omar-abdo.com/cv/");
  expect(head.alternates.map((alternate) => alternate.hreflang)).toEqual(["en", "x-default"]);
});
