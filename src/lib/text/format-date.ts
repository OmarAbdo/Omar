import type { Locale } from "../i18n/locale.ts";

/** "July 2026". Arabic keeps Latin digits, which is what UAE readers see in technical text. */
export const formatMonthYear = (date: Date, locale: Locale): string =>
  new Intl.DateTimeFormat(`${locale}-u-nu-latn`, {
    month: "long",
    year: "numeric",
    timeZone: "UTC",
  }).format(date);
