import { LOCALE_META, LOCALES, type Locale } from "../../lib/i18n/locale.ts";
import { localizePath, type Alternate } from "../../lib/i18n/paths.ts";
import { parseSitePath, type SitePath } from "../../lib/url/site-path.ts";
import type { NavCopy } from "../copy/types.ts";
import { CV_PATH } from "./cv-page.ts";
import { WRITING_PATH } from "./writing-pages.ts";

export interface NavLink {
  readonly href: SitePath;
  readonly label: string;
  /** The language of the page the link opens. Writing and the CV are English only. */
  readonly lang: Locale;
}

export interface LanguageLink {
  readonly code: Locale;
  readonly href: SitePath;
  readonly label: string;
  readonly isCurrent: boolean;
}

const ROOT = parseSitePath("/");

export const buildNavLinks = (locale: Locale, nav: NavCopy): readonly NavLink[] => {
  const home = localizePath(locale, ROOT);
  const buildHomeLink = (anchor: string, label: string): NavLink => ({
    href: parseSitePath(`${home}#${anchor}`),
    label,
    lang: locale,
  });
  return [
    buildHomeLink("work", nav.work),
    buildHomeLink("projects", nav.projects),
    { href: WRITING_PATH, label: nav.writing, lang: "en" },
    { href: CV_PATH, label: nav.cv, lang: "en" },
    buildHomeLink("contact", nav.contact),
  ];
};

export const buildLanguageLinks = (
  locale: Locale,
  path: SitePath,
  alternates: readonly Alternate[],
): readonly LanguageLink[] =>
  LOCALES.map((code) => ({
    code,
    href: localizePath(
      code,
      alternates.some((alternate) => alternate.hreflang === code) ? path : ROOT,
    ),
    label: LOCALE_META[code].shortLabel,
    isCurrent: code === locale,
  }));
