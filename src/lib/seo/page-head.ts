import { LOCALE_META, type Locale } from "../i18n/locale.ts";
import { listAlternates, localizePath, type Alternate } from "../i18n/paths.ts";
import { parseAbsoluteUrl, type AbsoluteUrl } from "../url/absolute-url.ts";
import type { SitePath } from "../url/site-path.ts";

/** Where a page lives: its language, its path, and every language it exists in. */
export interface PageAddress {
  readonly locale: Locale;
  readonly path: SitePath;
  readonly locales: readonly Locale[];
}

export interface PageHeadInput extends PageAddress {
  readonly title: string;
  readonly description: string;
}

export interface PageHead {
  readonly title: string;
  readonly description: string;
  readonly canonicalUrl: AbsoluteUrl;
  readonly alternates: readonly Alternate[];
  readonly ogLocale: string;
  readonly ogAlternateLocales: readonly string[];
}

export const buildPageHead = (input: PageHeadInput, site: AbsoluteUrl): PageHead => ({
  title: input.title,
  description: input.description,
  canonicalUrl: parseAbsoluteUrl(new URL(localizePath(input.locale, input.path), site).href),
  alternates: listAlternates(input.path, site, input.locales),
  ogLocale: LOCALE_META[input.locale].ogLocale,
  ogAlternateLocales: input.locales
    .filter((locale) => locale !== input.locale)
    .map((locale) => LOCALE_META[locale].ogLocale),
});
