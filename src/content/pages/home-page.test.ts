import { expect, test } from "vitest";
import { buildHomePage } from "./home-page.ts";

test("the Arabic home page is framed for /ar/ with Arabic chrome", () => {
  const { head, chrome, jsonLd } = buildHomePage("ar").frame;
  expect(head.canonicalUrl).toBe("https://omar-abdo.com/ar/");
  expect(chrome.brand).toBe("عمر عبده");
  expect(JSON.parse(jsonLd)).toEqual([
    expect.objectContaining({ "@type": "Person", name: "Omar Abdo" }),
  ]);
});
