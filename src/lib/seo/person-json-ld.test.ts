import { expect, test } from "vitest";
import { parseEmailAddress } from "../types/email-address.ts";
import { parseAbsoluteUrl } from "../url/absolute-url.ts";
import { buildPersonJsonLd, serializeJsonLd } from "./person-json-ld.ts";

const person = {
  name: "Omar Abdo",
  alternateNames: ["Omar Abdou"],
  jobTitle: "Senior Software Engineer",
  email: parseEmailAddress("omar@example.com"),
  sameAs: [parseAbsoluteUrl("https://github.com/OmarAbdo")],
  city: "Berlin",
};

test("describes the person for search engines", () => {
  expect(buildPersonJsonLd(person, parseAbsoluteUrl("https://omar-abdo.com/"))).toEqual({
    "@context": "https://schema.org",
    "@type": "Person",
    name: "Omar Abdo",
    alternateName: ["Omar Abdou"],
    jobTitle: "Senior Software Engineer",
    email: "mailto:omar@example.com",
    url: "https://omar-abdo.com/",
    sameAs: ["https://github.com/OmarAbdo"],
    address: { "@type": "PostalAddress", addressLocality: "Berlin" },
  });
});

test("serialised JSON-LD is a list of documents that cannot close its script tag", () => {
  const serialized = serializeJsonLd([
    { name: "</script><script>alert(1)</script>" },
    { name: "b" },
  ]);
  expect(serialized).not.toContain("</script>");
  expect(JSON.parse(serialized)).toHaveLength(2);
});
