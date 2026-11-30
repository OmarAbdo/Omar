/**
 * Draws a 1200×630 share image for every page in the built sitemap and writes it where the page's
 * og:image points (public/og/). Each card is drawn inside the real page, so it uses the site's
 * fonts, language and direction. Run after `npm run build`: `npm run og:images`, then commit.
 */
import { chromium, type Browser } from "@playwright/test";
import { readFileSync } from "node:fs";
import { parseAbsoluteUrl, type AbsoluteUrl } from "../src/lib/url/absolute-url.ts";
import { runWithPreviewServer } from "./preview-server.ts";

const SITE_SUFFIX = " · Omar Abdo";

const CARD_STYLE = `
  body { margin: 0; background: #ffffff; }
  .og { box-sizing: border-box; width: 1200px; height: 630px; padding: 56px 72px 64px;
    display: flex; flex-direction: column; color: #0a0a0a; background: #ffffff; }
  .og-bar { display: flex; justify-content: space-between; align-items: baseline;
    padding-block-end: 20px; border-block-end: 1px solid #0a0a0a;
    font-size: 22px; font-weight: 700; font-stretch: 125%; letter-spacing: 0.02em; }
  .og-bar span:last-child { font-weight: 400; font-stretch: 100%; color: #595959; }
  .og-title { margin-block: auto 0; font-size: 68px; line-height: 1.02; letter-spacing: -0.035em;
    font-weight: 800; font-stretch: 125%; max-width: 1000px; }
  .og-text { margin-block-start: 24px; font-size: 26px; line-height: 1.4; color: #3a3a3a;
    max-width: 960px; }
  .og-rule { margin-block-start: 40px; height: 10px; width: 120px; background: #ff4f00; }
  html[lang="ar"] .og-title { letter-spacing: 0; line-height: 1.3; font-weight: 700; }
`;

const readLocations = (xml: string): readonly string[] =>
  [...xml.matchAll(/<loc>([^<]+)<\/loc>/gu)].map((match) => match[1] ?? "");

const SITE_PAGES: readonly string[] = readLocations(readFileSync("dist/sitemap-index.xml", "utf8"))
  .flatMap((location) => readLocations(readFileSync(`dist${new URL(location).pathname}`, "utf8")))
  .map((location) => new URL(location).pathname);

const escapeHtml = (text: string): string =>
  text.replaceAll("&", "&amp;").replaceAll("<", "&lt;").replaceAll(">", "&gt;");

const toCardHtml = (title: string, description: string): string => `
  <div class="og">
    <div class="og-bar"><span>OMAR ABDO</span><span>omar-abdo.com</span></div>
    <h1 class="og-title">${escapeHtml(title.replace(SITE_SUFFIX, ""))}</h1>
    <p class="og-text">${escapeHtml(description)}</p>
    <div class="og-rule"></div>
  </div>`;

const renderCard = async (browser: Browser, url: AbsoluteUrl): Promise<string> => {
  const page = await browser.newPage({ viewport: { width: 1200, height: 630 } });
  await page.emulateMedia({ colorScheme: "light", reducedMotion: "reduce" });
  await page.route("**/api/**", async (route) => route.abort());
  await page.goto(url, { waitUntil: "networkidle" });
  const imageUrl = (await page.locator('meta[property="og:image"]').getAttribute("content")) ?? "";
  const description =
    (await page.locator('meta[name="description"]').getAttribute("content")) ?? "";
  const html = toCardHtml(await page.title(), description);
  await page.locator("body").evaluate((body, card) => {
    body.setHTMLUnsafe(card);
  }, html);
  await page.addStyleTag({ content: CARD_STYLE });
  await page.evaluate(async () => document.fonts.ready.then(() => undefined));
  const output = `public${new URL(imageUrl).pathname}`;
  await page.screenshot({ path: output });
  await page.close();
  return output;
};

await runWithPreviewServer(4331, async (origin) => {
  const browser = await chromium.launch();
  const outputs = await SITE_PAGES.reduce<Promise<readonly string[]>>(
    async (earlier, path) => [
      ...(await earlier),
      await renderCard(browser, parseAbsoluteUrl(`${origin}${path}`)),
    ],
    Promise.resolve([]),
  );
  await browser.close();
  console.log(`Wrote ${String(outputs.length)} share images:\n${outputs.join("\n")}`);
});
