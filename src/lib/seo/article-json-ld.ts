import type { AbsoluteUrl } from "../url/absolute-url.ts";

export interface ArticleMeta {
  readonly title: string;
  readonly description: string;
  readonly published: Date;
}

export interface Author {
  readonly name: string;
  readonly url: AbsoluteUrl;
}

export const buildArticleJsonLd = (
  article: ArticleMeta,
  articleUrl: AbsoluteUrl,
  author: Author,
): Readonly<Record<string, unknown>> => ({
  "@context": "https://schema.org",
  "@type": "BlogPosting",
  headline: article.title,
  description: article.description,
  datePublished: article.published.toISOString().slice(0, 10),
  url: articleUrl,
  mainEntityOfPage: articleUrl,
  inLanguage: "en",
  author: { "@type": "Person", name: author.name, url: author.url },
});
