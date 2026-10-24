import { expect, test } from "@playwright/test";
import { SITE_PAGES } from "./site-pages.ts";

SITE_PAGES.forEach((path) => {
  test(`${path} never scrolls sideways`, async ({ page }) => {
    await page.goto(path);
    const overflow = await page.evaluate(
      () => document.documentElement.scrollWidth - document.documentElement.clientWidth,
    );
    expect(overflow).toBeLessThanOrEqual(0);
  });
});

test("Arabic flips the layout: the brand sits on the right", async ({ page }) => {
  await page.goto("/ar/");
  const brand = await page.locator(".brand").boundingBox();
  const width = page.viewportSize()?.width ?? 0;
  expect(brand?.x ?? 0).toBeGreaterThan(width / 2);
});
