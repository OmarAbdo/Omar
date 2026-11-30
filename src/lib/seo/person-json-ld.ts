import type { EmailAddress } from "../types/email-address.ts";
import type { AbsoluteUrl } from "../url/absolute-url.ts";

export interface PersonProfile {
  readonly name: string;
  readonly alternateNames: readonly string[];
  readonly jobTitle: string;
  readonly email: EmailAddress;
  readonly sameAs: readonly AbsoluteUrl[];
  readonly city: string;
}

export const buildPersonJsonLd = (
  person: PersonProfile,
  homeUrl: AbsoluteUrl,
): Readonly<Record<string, unknown>> => ({
  "@context": "https://schema.org",
  "@type": "Person",
  name: person.name,
  alternateName: person.alternateNames,
  jobTitle: person.jobTitle,
  email: `mailto:${person.email}`,
  url: homeUrl,
  sameAs: person.sameAs,
  address: { "@type": "PostalAddress", addressLocality: person.city },
});

/** JSON for a <script type="application/ld+json"> block (a list of documents); "<" is escaped so content can't end the tag. */
export const serializeJsonLd = (documents: readonly Readonly<Record<string, unknown>>[]): string =>
  JSON.stringify(documents).replaceAll("<", String.raw`\u003c`);
