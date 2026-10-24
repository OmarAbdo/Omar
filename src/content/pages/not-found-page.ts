import { parseSitePath } from "../../lib/url/site-path.ts";
import { buildPageFrame, type PageFrame } from "./page-frame.ts";

export const NOT_FOUND_COPY = {
  heading: "This page does not exist.",
  body: "It may have moved when the site was rebuilt. These are the ways back:",
} as const;

export const buildNotFoundFrame = (): PageFrame => ({
  ...buildPageFrame({
    locale: "en",
    path: parseSitePath("/404/"),
    meta: {
      title: "Page not found · Omar Abdo",
      description: "This page does not exist on omar-abdo.com.",
    },
    locales: ["en"],
    structuredData: [],
  }),
  isIndexable: false,
});
