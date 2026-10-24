import { expect, test } from "vitest";
import { DEFAULT_LOCALE, isLocale, LOCALE_META, LOCALES } from "./locale.ts";

test("the site speaks English, German and Arabic, English first", () => {
  expect(LOCALES).toEqual(["en", "de", "ar"]);
  expect(DEFAULT_LOCALE).toBe("en");
});

test("only known locales pass", () => {
  expect(isLocale("de")).toBe(true);
  expect(isLocale("pt")).toBe(false);
});

test("Arabic is right to left and targets the UAE for Open Graph", () => {
  expect(LOCALE_META.ar.dir).toBe("rtl");
  expect(LOCALE_META.ar.ogLocale).toBe("ar_AE");
  expect(LOCALE_META.de.dir).toBe("ltr");
});
