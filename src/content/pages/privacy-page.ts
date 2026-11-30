import { parseSitePath } from "../../lib/url/site-path.ts";
import { buildPageFrame, type PageFrame } from "./page-frame.ts";

export const PRIVACY_PATH = parseSitePath("/privacy/");

export const buildPrivacyFrame = (): PageFrame =>
  buildPageFrame({
    locale: "en",
    path: PRIVACY_PATH,
    meta: {
      title: "Privacy · Omar Abdo",
      description:
        "How omar-abdo.com counts visits without cookies, what it keeps, for how long, and your rights under the GDPR.",
    },
    locales: ["en"],
    structuredData: [],
  });
