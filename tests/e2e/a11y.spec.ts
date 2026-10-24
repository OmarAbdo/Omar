import AxeBuilder from "@axe-core/playwright";
import { expect, test } from "@playwright/test";
import { SITE_PAGES } from "./site-pages.ts";

type AxeResults = Awaited<ReturnType<AxeBuilder["analyze"]>>;

const describeViolations = (results: AxeResults): readonly string[] =>
  results.violations.flatMap((violation) =>
    violation.nodes.map((node) => `${violation.id}: ${node.html.slice(0, 120)}`),
  );

SITE_PAGES.forEach((path) => {
  test(`${path} has no WCAG 2.2 AA violations`, async ({ page }) => {
    await page.goto(path);
    const results = await new AxeBuilder({ page })
      .withTags(["wcag2a", "wcag2aa", "wcag21aa", "wcag22aa"])
      .analyze();
    expect(describeViolations(results)).toEqual([]);
  });
});
