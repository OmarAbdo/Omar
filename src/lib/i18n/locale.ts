export const LOCALES = ["en", "de", "ar"] as const;

export type Locale = (typeof LOCALES)[number];

export const DEFAULT_LOCALE: Locale = "en";

export const isLocale = (candidate: string): candidate is Locale =>
  LOCALES.some((locale) => locale === candidate);

interface LocaleMeta {
  readonly dir: "ltr" | "rtl";
  readonly ogLocale: string;
  readonly nativeName: string;
  readonly shortLabel: string;
}

export const LOCALE_META: Readonly<Record<Locale, LocaleMeta>> = {
  en: { dir: "ltr", ogLocale: "en_US", nativeName: "English", shortLabel: "EN" },
  de: { dir: "ltr", ogLocale: "de_DE", nativeName: "Deutsch", shortLabel: "DE" },
  ar: { dir: "rtl", ogLocale: "ar_AE", nativeName: "العربية", shortLabel: "عربي" },
};
