import type { ArticleMeta } from "../../lib/seo/article-json-ld.ts";
import { countReadingMinutes } from "../../lib/text/reading-time.ts";
import type { Slug } from "../../lib/types/slug.ts";
import type { SitePath } from "../../lib/url/site-path.ts";
import { buildArticlePath } from "./writing-pages.ts";

interface SeriesRef {
  readonly name: string;
  readonly part: number;
}

export interface ArticleData extends ArticleMeta {
  readonly series?: SeriesRef | undefined;
}

export interface ArticleListItem {
  readonly href: SitePath;
  readonly article: ArticleMeta;
  readonly minutes: number;
  readonly seriesLabel: string | null;
}

const describeSeries = (series: SeriesRef | undefined): string | null =>
  series === undefined ? null : `${series.name} · Part ${String(series.part)}`;

export const toArticleListItem = (
  slug: Slug,
  article: ArticleData,
  body: string,
): ArticleListItem => ({
  href: buildArticlePath(slug),
  article,
  minutes: countReadingMinutes(body),
  seriesLabel: describeSeries(article.series),
});

/** Newest first; parts of one series published together read in order. */
export const compareArticles = (left: ArticleData, right: ArticleData): number =>
  right.published.getTime() - left.published.getTime() ||
  (left.series?.part ?? 0) - (right.series?.part ?? 0);
