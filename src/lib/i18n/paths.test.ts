import { expect, test } from "vitest";
import { parseAbsoluteUrl } from "../url/absolute-url.ts";
import { parseSitePath } from "../url/site-path.ts";
import { listAlternates, localizePath, resolveLocaleParam, toLocaleParam } from "./paths.ts";

const site = parseAbsoluteUrl("https://omar-abdo.com");
const projectPath = parseSitePath("/projects/crystal/");

test("English lives at the root, other languages under their code", () => {
  expect(localizePath("en", parseSitePath("/"))).toBe("/");
  expect(localizePath("de", parseSitePath("/"))).toBe("/de/");
  expect(localizePath("ar", projectPath)).toBe("/ar/projects/crystal/");
});

test("alternates name every language and point x-default to English", () => {
  expect(listAlternates(projectPath, site)).toEqual([
    { hreflang: "en", href: "https://omar-abdo.com/projects/crystal/" },
    { hreflang: "de", href: "https://omar-abdo.com/de/projects/crystal/" },
    { hreflang: "ar", href: "https://omar-abdo.com/ar/projects/crystal/" },
    { hreflang: "x-default", href: "https://omar-abdo.com/projects/crystal/" },
  ]);
});

test("an English-only page lists only English and x-default", () => {
  expect(listAlternates(parseSitePath("/cv/"), site, ["en"])).toEqual([
    { hreflang: "en", href: "https://omar-abdo.com/cv/" },
    { hreflang: "x-default", href: "https://omar-abdo.com/cv/" },
  ]);
});

test("route params map to locales and back", () => {
  expect(resolveLocaleParam(undefined)).toBe("en");
  expect(resolveLocaleParam("ar")).toBe("ar");
  expect(() => resolveLocaleParam("pt")).toThrow();
  expect(toLocaleParam("en")).toBeUndefined();
  expect(toLocaleParam("de")).toBe("de");
});
