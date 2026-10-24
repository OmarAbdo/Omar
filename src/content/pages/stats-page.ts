import { parseSitePath } from "../../lib/url/site-path.ts";
import { buildPageFrame, type PageFrame } from "./page-frame.ts";

/** The private analytics dashboard. Not indexed, not in the sitemap, and it doesn't count itself. */
export const buildStatsFrame = (): PageFrame => ({
  ...buildPageFrame({
    locale: "en",
    path: parseSitePath("/stats/"),
    meta: {
      title: "Stats · Omar Abdo",
      description: "Private visitor statistics for omar-abdo.com.",
    },
    locales: ["en"],
    structuredData: [],
  }),
  isIndexable: false,
});
