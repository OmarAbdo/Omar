import type { CollectionEntry } from "astro:content";
import { parseSlug } from "../../lib/types/slug.ts";
import { compareArticles, toArticleListItem, type ArticleListItem } from "./article-list.ts";

type WritingEntry = CollectionEntry<"writing">;

export const toArticleItem = (entry: WritingEntry): ArticleListItem =>
  toArticleListItem(parseSlug(entry.id), entry.data, entry.body ?? "");

/** Every article as a list item, newest first. */
export const listArticles = (entries: readonly WritingEntry[]): readonly ArticleListItem[] =>
  entries.toSorted((left, right) => compareArticles(left.data, right.data)).map(toArticleItem);

/** The other parts of the article's series, in reading order, or nothing for a standalone article. */
export const listSeriesParts = (
  entries: readonly WritingEntry[],
  entry: WritingEntry,
): readonly ArticleListItem[] => {
  const { series } = entry.data;
  if (series === undefined) return [];
  return listArticles(entries.filter(({ data }) => data.series?.name === series.name));
};
