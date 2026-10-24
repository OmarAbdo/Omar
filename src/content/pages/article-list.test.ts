import { expect, test } from "vitest";
import { parseSlug } from "../../lib/types/slug.ts";
import { compareArticles, toArticleListItem, type ArticleData } from "./article-list.ts";

const base = { title: "T", description: "D" };

test("orders newest first and series parts of the same day in reading order", () => {
  const articles: readonly ArticleData[] = [
    { ...base, published: new Date("2025-01-01") },
    { ...base, published: new Date("2026-07-16"), series: { name: "Raft", part: 2 } },
    { ...base, published: new Date("2026-07-16"), series: { name: "Raft", part: 1 } },
  ];
  const ordered = articles.toSorted(compareArticles).map((article) => article.series?.part ?? 0);
  expect(ordered).toEqual([1, 2, 0]);
});

test("a list item links to the article and names its series part", () => {
  const item = toArticleListItem(
    parseSlug("raft-part-2"),
    { ...base, published: new Date("2026-07-16"), series: { name: "Understanding Raft", part: 2 } },
    "word ".repeat(500),
  );
  expect(item).toMatchObject({
    href: "/writing/raft-part-2/",
    minutes: 3,
    seriesLabel: "Understanding Raft · Part 2",
  });
});
