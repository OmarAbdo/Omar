import { readFileSync } from "node:fs";

const readLocations = (xml: string): readonly string[] =>
  [...xml.matchAll(/<loc>([^<]+)<\/loc>/gu)].map((match) => match[1] ?? "");

const readDistFile = (location: string): string =>
  readFileSync(`dist${new URL(location).pathname}`, "utf8");

/**
 * Every page the built sitemap lists, as local paths. New pages get checked without touching the
 * tests; a page missing from the sitemap is a bug the SEO spec reports.
 */
export const SITE_PAGES: readonly string[] = readLocations(
  readFileSync("dist/sitemap-index.xml", "utf8"),
)
  .flatMap((location) => readLocations(readDistFile(location)))
  .map((location) => new URL(location).pathname);

export const readLocaleOfPath = (path: string): string => /^\/(de|ar)\//u.exec(path)?.[1] ?? "en";
