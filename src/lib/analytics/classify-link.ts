import type { EventName } from "./tracked-event.ts";

export interface LinkClick {
  readonly url: URL;
  readonly hreflang: string | null;
  readonly pageLang: string;
  readonly siteHost: string;
}

const EXTERNAL_HOSTS: readonly (readonly [RegExp, EventName])[] = [
  [/(?:^|\.)wa\.me$/u, "whatsapp"],
  [/(?:^|\.)linkedin\.com$/u, "linkedin"],
  [/^github\.com$/u, "github"],
];

const classifyExternal = (host: string): EventName =>
  EXTERNAL_HOSTS.find(([pattern]) => pattern.test(host))?.[1] ?? "outbound";

const classifyInternal = (click: LinkClick): EventName | null => {
  if (click.url.pathname.endsWith(".pdf")) return "cv-download";
  return click.hreflang !== null && click.hreflang !== click.pageLang ? "language" : null;
};

/** Which counted event a click is, or null for ordinary navigation inside the site. */
export const classifyLink = (click: LinkClick): EventName | null => {
  const { url } = click;
  if (url.protocol === "mailto:") return "email";
  return url.host === click.siteHost ? classifyInternal(click) : classifyExternal(url.host);
};
