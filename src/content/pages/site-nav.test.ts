import { expect, test } from "vitest";
import { listAlternates } from "../../lib/i18n/paths.ts";
import { parseAbsoluteUrl } from "../../lib/url/absolute-url.ts";
import { parseSitePath } from "../../lib/url/site-path.ts";
import { readCopy } from "../copy/index.ts";
import { buildLanguageLinks, buildNavLinks } from "./site-nav.ts";

const site = parseAbsoluteUrl("https://omar-abdo.com");

test("German navigation keeps home anchors in German and marks English-only pages", () => {
  const links = buildNavLinks("de", readCopy("de").chrome.nav);
  expect(links.map((link) => [link.href, link.lang])).toEqual([
    ["/de/#work", "de"],
    ["/de/#projects", "de"],
    ["/writing/", "en"],
    ["/cv/", "en"],
    ["/de/#contact", "de"],
  ]);
});

test("on an English-only page the other languages link to their home page", () => {
  const path = parseSitePath("/cv/");
  const links = buildLanguageLinks("en", path, listAlternates(path, site, ["en"]));
  expect(links.map((link) => [link.code, link.href, link.isCurrent])).toEqual([
    ["en", "/cv/", true],
    ["de", "/de/", false],
    ["ar", "/ar/", false],
  ]);
});
