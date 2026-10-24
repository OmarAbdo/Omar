import { expect, test } from "vitest";
import { parseAbsoluteUrl } from "../url/absolute-url.ts";
import { buildSoftwareJsonLd } from "./software-json-ld.ts";

test("describes an open-source project and where its code lives", () => {
  const software = {
    name: "Crystal",
    description: "A Raft key-value store in Go.",
    language: "Go",
    repoUrl: parseAbsoluteUrl("https://github.com/OmarAbdo/Crystal"),
  };
  const pageUrl = parseAbsoluteUrl("https://omar-abdo.com/projects/crystal/");
  const author = { name: "Omar Abdo", url: parseAbsoluteUrl("https://omar-abdo.com/") };
  expect(buildSoftwareJsonLd(software, pageUrl, author)).toEqual({
    "@context": "https://schema.org",
    "@type": "SoftwareSourceCode",
    name: "Crystal",
    description: "A Raft key-value store in Go.",
    programmingLanguage: "Go",
    codeRepository: "https://github.com/OmarAbdo/Crystal",
    url: "https://omar-abdo.com/projects/crystal/",
    author: { "@type": "Person", name: "Omar Abdo", url: "https://omar-abdo.com/" },
  });
});
