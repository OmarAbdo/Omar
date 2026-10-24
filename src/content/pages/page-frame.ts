import type { Locale } from "../../lib/i18n/locale.ts";
import { buildPageHead, type PageAddress, type PageHead } from "../../lib/seo/page-head.ts";
import { buildPersonJsonLd, serializeJsonLd } from "../../lib/seo/person-json-ld.ts";
import type { SitePath } from "../../lib/url/site-path.ts";
import { readCopy } from "../copy/index.ts";
import type { ChromeCopy, PageMetaCopy } from "../copy/types.ts";
import { PROFILE, SITE_URL } from "../site/profile.ts";

/** Everything the shared layout needs to render any page. */
export interface PageFrame {
  readonly locale: Locale;
  readonly path: SitePath;
  readonly head: PageHead;
  readonly chrome: ChromeCopy;
  readonly jsonLd: string;
  readonly isIndexable: boolean;
}

/** `locales`: the languages this page exists in. Writing, case studies and the CV are English only. */
export interface PageFrameInput extends PageAddress {
  readonly meta: PageMetaCopy;
  readonly structuredData: readonly Readonly<Record<string, unknown>>[];
}

export const buildPageFrame = (input: PageFrameInput): PageFrame => {
  const { locale, path, meta, locales } = input;
  return {
    locale,
    path,
    head: buildPageHead(
      { locale, path, title: meta.title, description: meta.description, locales },
      SITE_URL,
    ),
    chrome: readCopy(locale).chrome,
    jsonLd: serializeJsonLd([buildPersonJsonLd(PROFILE, SITE_URL), ...input.structuredData]),
    isIndexable: true,
  };
};
