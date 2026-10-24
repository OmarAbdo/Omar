import { expect, test } from "vitest";
import { parseAbsoluteUrl } from "../url/absolute-url.ts";
import { parseSitePath } from "../url/site-path.ts";
import { buildPageHead } from "./page-head.ts";

const site = parseAbsoluteUrl("https://omar-abdo.com");

test("builds canonical, alternates and Open Graph locales for a page", () => {
  const head = buildPageHead(
    {
      locale: "ar",
      path: parseSitePath("/"),
      title: "عمر عبده",
      description: "وصف",
      locales: ["en", "de", "ar"],
    },
    site,
  );
  expect(head.canonicalUrl).toBe("https://omar-abdo.com/ar/");
  expect(head.alternates).toHaveLength(4);
  expect(head.ogLocale).toBe("ar_AE");
  expect(head.ogAlternateLocales).toEqual(["en_US", "de_DE"]);
  expect(head.title).toBe("عمر عبده");
});

test("an English-only page has no other Open Graph locales", () => {
  const head = buildPageHead(
    { locale: "en", path: parseSitePath("/cv/"), title: "CV", description: "CV", locales: ["en"] },
    site,
  );
  expect(head.alternates.map((alternate) => alternate.hreflang)).toEqual(["en", "x-default"]);
  expect(head.ogAlternateLocales).toEqual([]);
});
