import { buildSoftwareJsonLd } from "../../lib/seo/software-json-ld.ts";
import { parseAbsoluteUrl } from "../../lib/url/absolute-url.ts";
import { parseSitePath, type SitePath } from "../../lib/url/site-path.ts";
import { readCopy } from "../copy/index.ts";
import { PROJECT_FACTS, type ProjectId } from "../projects.ts";
import { PROFILE, SITE_URL } from "../site/profile.ts";
import { buildPageFrame, type PageFrame } from "./page-frame.ts";

export const CASE_STUDY_COPY = {
  label: "Case study",
  back: "All projects",
  role: "Role",
  stack: "Stack",
  status: "Status",
  year: "Since",
  code: "Code",
} as const;

export const buildCaseStudyPath = (id: ProjectId): SitePath => parseSitePath(`/projects/${id}/`);

/** The English tagline from the home page copy, so the two never drift apart. */
export const readTagline = (id: ProjectId): string => {
  const { projects } = readCopy("en").home;
  return projects.entries[id].tagline;
};

const toLowerFirst = (text: string): string => `${text.charAt(0).toLowerCase()}${text.slice(1)}`;

export const buildCaseStudyFrame = (id: ProjectId, description: string): PageFrame => {
  const facts = PROJECT_FACTS[id];
  const path = buildCaseStudyPath(id);
  const pageUrl = parseAbsoluteUrl(new URL(path, SITE_URL).href);
  const software = {
    name: facts.name,
    description,
    language: facts.language,
    repoUrl: facts.repoUrl,
  };
  return buildPageFrame({
    locale: "en",
    path,
    meta: { title: `${facts.name}, ${toLowerFirst(readTagline(id))} · Omar Abdo`, description },
    locales: ["en"],
    structuredData: [buildSoftwareJsonLd(software, pageUrl, { name: PROFILE.name, url: SITE_URL })],
  });
};
