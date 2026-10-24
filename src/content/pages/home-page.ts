import type { Locale } from "../../lib/i18n/locale.ts";
import { parseSitePath } from "../../lib/url/site-path.ts";
import { readCopy } from "../copy/index.ts";
import type { HomeCopy } from "../copy/types.ts";
import { buildPageFrame, type PageFrame } from "./page-frame.ts";

const HOME_PATH = parseSitePath("/");

export interface HomePage {
  readonly frame: PageFrame;
  readonly home: HomeCopy;
}

export const buildHomePage = (locale: Locale): HomePage => {
  const { home } = readCopy(locale);
  return { frame: buildPageFrame(locale, HOME_PATH, home.meta), home };
};
