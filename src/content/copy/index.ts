import type { Locale } from "../../lib/i18n/locale.ts";
import { ar } from "./ar.ts";
import { de } from "./de.ts";
import { en } from "./en.ts";
import type { SiteCopy } from "./types.ts";

const COPY: Readonly<Record<Locale, SiteCopy>> = { en, de, ar };

export const readCopy = (locale: Locale): SiteCopy => COPY[locale];
