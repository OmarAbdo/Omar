import type { AbsoluteUrl } from "../url/absolute-url.ts";
import { parseAbsoluteUrl } from "../url/absolute-url.ts";
import { parseSitePath, type SitePath } from "../url/site-path.ts";
import { DEFAULT_LOCALE, isLocale, LOCALES, type Locale } from "./locale.ts";

export interface Alternate {
  readonly hreflang: Locale | "x-default";
  readonly href: AbsoluteUrl;
}

export const localizePath = (locale: Locale, path: SitePath): SitePath =>
  locale === DEFAULT_LOCALE ? path : parseSitePath(`/${locale}${path}`);

const toAbsolute = (site: AbsoluteUrl, path: SitePath): AbsoluteUrl =>
  parseAbsoluteUrl(new URL(path, site).href);

/** The languages a page exists in, plus x-default (always the English page). */
export const listAlternates = (
  path: SitePath,
  site: AbsoluteUrl,
  locales: readonly Locale[] = LOCALES,
): readonly Alternate[] => [
  ...locales.map((locale) => ({
    hreflang: locale,
    href: toAbsolute(site, localizePath(locale, path)),
  })),
  { hreflang: "x-default", href: toAbsolute(site, localizePath(DEFAULT_LOCALE, path)) },
];

/** Route params: English has none (it lives at the root), the others use their code. */
export const resolveLocaleParam = (param: string | undefined): Locale => {
  const candidate = param ?? DEFAULT_LOCALE;
  if (isLocale(candidate)) return candidate;
  throw new Error(`Unknown locale: ${candidate}`);
};

export const toLocaleParam = (locale: Locale): string | undefined =>
  locale === DEFAULT_LOCALE ? undefined : locale;
