import { expect, test } from "vitest";
import { classifyLink } from "./classify-link.ts";

const site = "omar-abdo.com";

test("names the clicks worth counting", () => {
  expect(
    classifyLink({
      url: new URL("https://omar-abdo.com/Omar-Abdo-CV.pdf"),
      hreflang: null,
      pageLang: "en",
      siteHost: site,
    }),
  ).toBe("cv-download");
  expect(
    classifyLink({
      url: new URL("mailto:omar@example.com"),
      hreflang: null,
      pageLang: "en",
      siteHost: site,
    }),
  ).toBe("email");
  expect(
    classifyLink({
      url: new URL("https://wa.me/491"),
      hreflang: null,
      pageLang: "ar",
      siteHost: site,
    }),
  ).toBe("whatsapp");
  expect(
    classifyLink({
      url: new URL("https://www.linkedin.com/in/omar-abdo/"),
      hreflang: null,
      pageLang: "en",
      siteHost: site,
    }),
  ).toBe("linkedin");
  expect(
    classifyLink({
      url: new URL("https://github.com/OmarAbdo/Crystal"),
      hreflang: null,
      pageLang: "en",
      siteHost: site,
    }),
  ).toBe("github");
  expect(
    classifyLink({
      url: new URL("https://raft.github.io/"),
      hreflang: null,
      pageLang: "en",
      siteHost: site,
    }),
  ).toBe("outbound");
  expect(
    classifyLink({
      url: new URL("https://omar-abdo.com/ar/"),
      hreflang: "ar",
      pageLang: "en",
      siteHost: site,
    }),
  ).toBe("language");
});

test("ignores ordinary links inside the site", () => {
  expect(
    classifyLink({
      url: new URL("https://omar-abdo.com/writing/"),
      hreflang: "en",
      pageLang: "en",
      siteHost: site,
    }),
  ).toBeNull();
  expect(
    classifyLink({
      url: new URL("https://omar-abdo.com/#work"),
      hreflang: null,
      pageLang: "de",
      siteHost: site,
    }),
  ).toBeNull();
});
