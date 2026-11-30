/**
 * The site's only script: about a kilobyte that reports page views and a few clicks to
 * /api/collect. No cookies, no storage, no fingerprinting. Do Not Track and Global Privacy
 * Control turn it off.
 */
import { classifyLink } from "../lib/analytics/classify-link.ts";
import type { EventName } from "../lib/analytics/tracked-event.ts";

const ENDPOINT = "/api/collect";

const hasOptedOut = (): boolean =>
  navigator.doNotTrack === "1" ||
  ("globalPrivacyControl" in navigator && navigator.globalPrivacyControl === true);

const readReferrerHost = (): string | null => {
  if (document.referrer === "") return null;
  const { host } = new URL(document.referrer);
  return host === location.host ? null : host;
};

const readRef = (): string | null => {
  const params = new URLSearchParams(location.search);
  return params.get("ref") ?? params.get("utm_source");
};

const send = (kind: "pageview" | "event", name: EventName | null): void => {
  const payload = {
    kind,
    path: location.pathname,
    name,
    referrerHost: readReferrerHost(),
    ref: readRef(),
    lang: document.documentElement.lang,
  };
  navigator.sendBeacon(ENDPOINT, JSON.stringify(payload));
};

const reportClick = (event: MouseEvent): void => {
  const link = event.target instanceof Element ? event.target.closest("a") : null;
  if (link === null) return;
  const name = classifyLink({
    url: new URL(link.href),
    hreflang: link.getAttribute("hreflang"),
    pageLang: document.documentElement.lang,
    siteHost: location.host,
  });
  if (name !== null) send("event", name);
};

const reportedDepths = new Set<EventName>();

const reportScrollDepth = (): void => {
  const { scrollHeight, clientHeight } = document.documentElement;
  const seen = (window.scrollY + clientHeight) / Math.max(scrollHeight, 1);
  if (seen < 0.5) return;
  const depth: EventName = seen >= 0.98 ? "scroll-100" : "scroll-50";
  if (reportedDepths.has(depth)) return;
  reportedDepths.add(depth);
  send("event", depth);
};

if (!hasOptedOut()) {
  send("pageview", null);
  document.addEventListener("click", reportClick, { capture: true });
  window.addEventListener("scroll", reportScrollDepth, { passive: true });
}
