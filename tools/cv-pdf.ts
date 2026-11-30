/**
 * Prints the built /cv/ page into public/Omar-Abdo-CV.pdf, so the PDF and the page never differ.
 * Run after `npm run build`: `npm run cv:pdf`. Commit the PDF; Netlify serves it as a static file.
 */
import { chromium } from "@playwright/test";
import { runWithPreviewServer } from "./preview-server.ts";

const OUTPUT = "public/Omar-Abdo-CV.pdf";

await runWithPreviewServer(4330, async (origin) => {
  const browser = await chromium.launch();
  const page = await browser.newPage();
  await page.goto(`${origin}/cv/`, { waitUntil: "networkidle" });
  await page.emulateMedia({ media: "print", colorScheme: "light" });
  await page.pdf({ path: OUTPUT, format: "A4", preferCSSPageSize: true });
  await browser.close();
  console.log(`Wrote ${OUTPUT}`);
});
