import { buildArticleJsonLd, type ArticleMeta } from "../../lib/seo/article-json-ld.ts";
import type { Slug } from "../../lib/types/slug.ts";
import { parseAbsoluteUrl } from "../../lib/url/absolute-url.ts";
import { parseSitePath, type SitePath } from "../../lib/url/site-path.ts";
import { PROFILE, SITE_URL } from "../site/profile.ts";
import { buildPageFrame, type PageFrame } from "./page-frame.ts";

export const WRITING_PATH = parseSitePath("/writing/");

export const WRITING_COPY = {
  heading: "Writing",
  intro:
    "Notes on distributed systems and the AI products I build. Each one started with something I built or something that broke.",
  readingTime: "min read",
  partOf: "Part",
  backToWriting: "All articles",
} as const;

export const buildArticlePath = (slug: Slug): SitePath => parseSitePath(`${WRITING_PATH}${slug}/`);

export const buildWritingIndexFrame = (): PageFrame =>
  buildPageFrame({
    locale: "en",
    path: WRITING_PATH,
    meta: {
      title: "Writing · Omar Abdo",
      description:
        "Articles by Omar Abdo on distributed systems, consensus with Raft, databases and Go, written from the systems he builds.",
    },
    locales: ["en"],
    structuredData: [],
  });

export const buildArticleFrame = (article: ArticleMeta, slug: Slug): PageFrame => {
  const path = buildArticlePath(slug);
  const author = { name: PROFILE.name, url: SITE_URL };
  return buildPageFrame({
    locale: "en",
    path,
    meta: { title: article.title, description: article.description },
    locales: ["en"],
    structuredData: [
      buildArticleJsonLd(article, parseAbsoluteUrl(new URL(path, SITE_URL).href), author),
    ],
  });
};
