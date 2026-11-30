import { readFileSync } from "node:fs";
import { expect, test, type APIRequestContext, type Page } from "@playwright/test";
import { parseSitePath, type SitePath } from "../../src/lib/url/site-path.ts";
import { readLocaleOfPath, SITE_PAGES } from "./site-pages.ts";

const SITE = "https://omar-abdo.com";

const readAttributes = async (
  page: Page,
  selector: string,
  attribute: string,
): Promise<readonly string[]> =>
  page
    .locator(selector)
    .evaluateAll(
      (elements, name) => elements.map((element) => element.getAttribute(name) ?? ""),
      attribute,
    );

const isJson = (text: string): boolean => {
  try {
    JSON.parse(text);
    return true;
  } catch {
    return false;
  }
};

const readStatus = async (
  request: APIRequestContext,
  href: SitePath,
): Promise<{ href: SitePath; status: number }> => ({
  href,
  status: (await request.get(href)).status(),
});

const readMeta = async (page: Page, selector: string, attribute: string): Promise<string> =>
  (await page.locator(selector).getAttribute(attribute)) ?? "";

test("the sitemap lists every language of the home page", () => {
  expect(SITE_PAGES).toEqual(expect.arrayContaining(["/", "/de/", "/ar/"]));
});

SITE_PAGES.forEach((path) => {
  test(`${path} is complete for search engines`, async ({ page, request }) => {
    const response = await page.goto(path);
    expect(response?.status()).toBe(200);
    const locale = readLocaleOfPath(path);
    await expect(page.locator("html")).toHaveAttribute("lang", locale);
    await expect(page.locator("html")).toHaveAttribute("dir", locale === "ar" ? "rtl" : "ltr");
    await expect(page.locator("h1")).toHaveCount(1);
    expect((await page.title()).length).toBeLessThanOrEqual(60);
    const description = await readMeta(page, 'meta[name="description"]', "content");
    expect(description.length).toBeGreaterThanOrEqual(70);
    expect(description.length).toBeLessThanOrEqual(160);
    expect(await readMeta(page, 'link[rel="canonical"]', "href")).toBe(`${SITE}${path}`);
    expect(await readMeta(page, 'meta[property="og:url"]', "content")).toBe(`${SITE}${path}`);
    const ogImage = new URL(await readMeta(page, 'meta[property="og:image"]', "content"));
    expect(ogImage.origin).toBe(SITE);
    const image = await request.get(ogImage.pathname);
    expect(image.status()).toBe(200);
    expect(image.headers()["content-type"]).toBe("image/png");
    const hreflangs = await readAttributes(page, 'link[rel="alternate"][hreflang]', "hreflang");
    expect(hreflangs).toEqual(expect.arrayContaining([locale, "x-default"]));
    const alternateUrls = await readAttributes(page, 'link[rel="alternate"][hreflang]', "href");
    expect(
      alternateUrls
        .map((href) => new URL(href).pathname)
        .filter((other) => !SITE_PAGES.includes(other)),
    ).toEqual([]);
    const jsonLd = await page.locator('script[type="application/ld+json"]').textContent();
    expect(isJson(jsonLd ?? "")).toBe(true);
  });

  test(`${path} links only to pages that exist`, async ({ page, request }) => {
    await page.goto(path);
    const hrefs = await readAttributes(page, 'a[href^="/"]', "href");
    const targets = [...new Set(hrefs.map((href) => parseSitePath(href.split("#")[0] ?? "")))];
    const statuses = await Promise.all(targets.map(async (href) => readStatus(request, href)));
    expect(statuses.filter((entry) => entry.status !== 200)).toEqual([]);
  });
});

test("titles and descriptions are unique across pages", async ({ page }) => {
  const heads = await SITE_PAGES.reduce<Promise<readonly string[]>>(async (earlier, path) => {
    const collected = await earlier;
    await page.goto(path);
    return [
      ...collected,
      await page.title(),
      await readMeta(page, 'meta[name="description"]', "content"),
    ];
  }, Promise.resolve([]));
  expect(new Set(heads).size).toBe(heads.length);
});

test("every redirect from the old site lands on a page that exists", async ({ request }) => {
  const targets = readFileSync("public/_redirects", "utf8")
    .split(/\r?\n/u)
    .filter((line) => line.startsWith("/"))
    .map((line) => line.split(/\s+/u)[1] ?? "")
    .map((target) => parseSitePath(target.split("#")[0] ?? ""));
  const statuses = await Promise.all(targets.map(async (target) => readStatus(request, target)));
  expect(statuses.filter((entry) => entry.status !== 200)).toEqual([]);
});

test("the private stats dashboard is neither indexed nor in the sitemap", async ({ page }) => {
  expect(SITE_PAGES).not.toContain("/stats/");
  await page.goto("/stats/");
  await expect(page.locator('meta[name="robots"]')).toHaveAttribute("content", "noindex");
});

test("unknown pages answer 404 and are not indexed", async ({ page }) => {
  const response = await page.goto("/this-page-does-not-exist/");
  expect(response?.status()).toBe(404);
  await expect(page.locator('meta[name="robots"]')).toHaveAttribute("content", "noindex");
});
