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
  readonly ogImageUrl: AbsoluteUrl;
}

/** Share images live in public/og/, one per page: `/de/` is `de.png`, `/` is `home.png`. */
const toOgImagePath = (localizedPath: SitePath): string =>
  `/og/${localizedPath.split("/").filter(Boolean).join("-") || "home"}.png`;

const toAbsolute = (path: string, site: AbsoluteUrl): AbsoluteUrl =>
  parseAbsoluteUrl(new URL(path, site).href);

export const buildPageHead = (input: PageHeadInput, site: AbsoluteUrl): PageHead => {
  const localizedPath = localizePath(input.locale, input.path);
  return {
    title: input.title,
    description: input.description,
    canonicalUrl: toAbsolute(localizedPath, site),
    alternates: listAlternates(input.path, site, input.locales),
    ogLocale: LOCALE_META[input.locale].ogLocale,
    ogAlternateLocales: input.locales
      .filter((locale) => locale !== input.locale)
      .map((locale) => LOCALE_META[locale].ogLocale),
    ogImageUrl: toAbsolute(toOgImagePath(localizedPath), site),
  };
};
