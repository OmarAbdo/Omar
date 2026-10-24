import { expect, test } from "vitest";
import { buildCaseStudyFrame, buildCaseStudyPath } from "./case-study-pages.ts";

test("a case study is an English page at /projects/<id>/ with SoftwareSourceCode data", () => {
  expect(buildCaseStudyPath("loom")).toBe("/projects/loom/");
  const { head, jsonLd } = buildCaseStudyFrame("loom", "An event-driven ticket marketplace.");
  expect(head.title).toBe("Loom, an event-driven ticket marketplace · Omar Abdo");
  expect(head.alternates.map((alternate) => alternate.hreflang)).toEqual(["en", "x-default"]);
  expect(JSON.parse(jsonLd)).toEqual([
    expect.objectContaining({ "@type": "Person" }),
    expect.objectContaining({
      "@type": "SoftwareSourceCode",
      codeRepository: "https://github.com/OmarAbdo/Loom",
    }),
  ]);
});
