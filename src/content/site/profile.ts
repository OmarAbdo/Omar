import type { PersonProfile } from "../../lib/seo/person-json-ld.ts";
import { parseEmailAddress } from "../../lib/types/email-address.ts";
import { parseAbsoluteUrl } from "../../lib/url/absolute-url.ts";
import { parseSitePath } from "../../lib/url/site-path.ts";

export const SITE_URL = parseAbsoluteUrl("https://omar-abdo.com/");

const EMAIL = parseEmailAddress("omar.abdo.jobs@gmail.com");
const LINKEDIN_URL = parseAbsoluteUrl("https://www.linkedin.com/in/omar-abdo/");
const GITHUB_URL = parseAbsoluteUrl("https://github.com/OmarAbdo");

export const CONTACT = {
  email: EMAIL,
  linkedinUrl: LINKEDIN_URL,
  githubUrl: GITHUB_URL,
  whatsappUrl: parseAbsoluteUrl("https://wa.me/491629082097"),
  cvPath: parseSitePath("/Omar-Abdou-CV.pdf"),
} as const;

export const PROFILE: PersonProfile = {
  name: "Omar Abdo",
  alternateNames: ["Omar Abdou", "عمر عبده"],
  jobTitle: "Senior Software Engineer",
  email: EMAIL,
  sameAs: [LINKEDIN_URL, GITHUB_URL],
  city: "Berlin",
};
