import type { AbsoluteUrl } from "../url/absolute-url.ts";
import type { Author } from "./article-json-ld.ts";

/** What identifies a piece of software: its name, main language and repository. */
export interface SoftwareIdentity {
  readonly name: string;
  readonly language: string;
  readonly repoUrl: AbsoluteUrl;
}

interface SoftwareFacts extends SoftwareIdentity {
  readonly description: string;
}

export const buildSoftwareJsonLd = (
  software: SoftwareFacts,
  pageUrl: AbsoluteUrl,
  author: Author,
): Readonly<Record<string, unknown>> => ({
  "@context": "https://schema.org",
  "@type": "SoftwareSourceCode",
  name: software.name,
  description: software.description,
  programmingLanguage: software.language,
  codeRepository: software.repoUrl,
  url: pageUrl,
  author: { "@type": "Person", name: author.name, url: author.url },
});
