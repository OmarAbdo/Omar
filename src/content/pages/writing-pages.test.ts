import { expect, test } from "vitest";
import { parseSlug } from "../../lib/types/slug.ts";
import { buildArticleFrame, buildWritingIndexFrame } from "./writing-pages.ts";

test("an article is an English-only page with BlogPosting data", () => {
  const meta = {
    title: "Raft, Part 1",
    description: "Why consensus is hard.",
    published: new Date("2026-07-16"),
  };
  const { head, jsonLd } = buildArticleFrame(meta, parseSlug("raft-part-1"));
  expect(head.canonicalUrl).toBe("https://omar-abdo.com/writing/raft-part-1/");
  expect(head.alternates.map((alternate) => alternate.hreflang)).toEqual(["en", "x-default"]);
  expect(JSON.parse(jsonLd)).toEqual([
    expect.objectContaining({ "@type": "Person" }),
    expect.objectContaining({ "@type": "BlogPosting", headline: "Raft, Part 1" }),
  ]);
});

test("the writing index lives at /writing/", () => {
  const { head } = buildWritingIndexFrame();
  expect(head.canonicalUrl).toBe("https://omar-abdo.com/writing/");
});
