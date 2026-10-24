import { parseSitePath } from "../../lib/url/site-path.ts";
import { buildPageFrame, type PageFrame } from "./page-frame.ts";

export const CV_PATH = parseSitePath("/cv/");

export const CV_COPY = {
  download: "Download as PDF",
  experience: "Experience",
  projects: "Selected projects",
  education: "Education",
  skills: "Skills",
} as const;

export const buildCvFrame = (): PageFrame =>
  buildPageFrame({
    locale: "en",
    path: CV_PATH,
    meta: {
      title: "CV · Omar Abdo, Senior Software Engineer",
      description:
        "CV of Omar Abdo, senior software engineer in Berlin. Distributed systems, Go backends and AI products, with nine years in fintech, SaaS and AI.",
    },
    locales: ["en"],
    structuredData: [],
  });
