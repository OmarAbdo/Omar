import { expect, test } from "vitest";
import { parseAbsoluteUrl } from "../url/absolute-url.ts";
import { buildArticleJsonLd } from "./article-json-ld.ts";

test("describes an article and its author for search engines", () => {
  const article = {
    title: "Understanding Raft, Part 1",
    description: "Why consensus is hard.",
    published: new Date("2026-07-16"),
  };
  const articleUrl = parseAbsoluteUrl("https://omar-abdo.com/writing/raft-part-1/");
  const author = { name: "Omar Abdo", url: parseAbsoluteUrl("https://omar-abdo.com/") };
  expect(buildArticleJsonLd(article, articleUrl, author)).toEqual({
    "@context": "https://schema.org",
    "@type": "BlogPosting",
    headline: "Understanding Raft, Part 1",
    description: "Why consensus is hard.",
    datePublished: "2026-07-16",
    url: "https://omar-abdo.com/writing/raft-part-1/",
    mainEntityOfPage: "https://omar-abdo.com/writing/raft-part-1/",
    inLanguage: "en",
    author: { "@type": "Person", name: "Omar Abdo", url: "https://omar-abdo.com/" },
  });
});
