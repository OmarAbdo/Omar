/**
 * Prints the built /cv/ page into public/Omar-Abdo-CV.pdf, so the PDF and the page never differ.
 * Run after `npm run build`: `npm run cv:pdf`. Commit the PDF; Netlify serves it as a static file.
 */
import { chromium } from "@playwright/test";
import { spawn } from "node:child_process";
import { setTimeout as sleep } from "node:timers/promises";

const PORT = 4330;
const ORIGIN = `http://localhost:${String(PORT)}`;
const OUTPUT = "public/Omar-Abdo-CV.pdf";

const isServing = async (): Promise<boolean> => {
  try {
    return (await fetch(`${ORIGIN}/cv/`)).ok;
  } catch {
    return false;
  }
};

const waitForServer = async (attemptsLeft: number): Promise<void> => {
  if (await isServing()) return;
  if (attemptsLeft === 0) throw new Error(`Preview server did not start on ${ORIGIN}`);
  await sleep(500);
  await waitForServer(attemptsLeft - 1);
};

const server = spawn(
  process.execPath,
  ["node_modules/astro/bin/astro.mjs", "preview", "--port", String(PORT)],
  {
    stdio: "ignore",
  },
);

try {
  await waitForServer(60);
  const browser = await chromium.launch();
  const page = await browser.newPage();
  await page.goto(`${ORIGIN}/cv/`, { waitUntil: "networkidle" });
  await page.emulateMedia({ media: "print", colorScheme: "light" });
  await page.pdf({ path: OUTPUT, format: "A4", preferCSSPageSize: true });
  await browser.close();
  console.log(`Wrote ${OUTPUT}`);
} finally {
  server.kill();
}
