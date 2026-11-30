import { isLocale, type Locale } from "../i18n/locale.ts";
import { parseSitePath, type SitePath } from "../url/site-path.ts";

/** Everything the site counts besides page views. Anything else is dropped at the door. */
const EVENT_NAMES = [
  "cv-download",
  "email",
  "whatsapp",
  "linkedin",
  "github",
  "outbound",
  "language",
  "scroll-50",
  "scroll-100",
] as const;

export type EventName = (typeof EVENT_NAMES)[number];

/** What the browser reports. No cookies, no IP, nothing that identifies a person. */
export interface TrackedEvent {
  readonly kind: "pageview" | "event";
  readonly path: SitePath;
  readonly name: EventName | null;
  readonly referrerHost: string | null;
  /** A short code from `?ref=` or `utm_source`, for example the company an application went to. */
  readonly ref: string | null;
  readonly lang: Locale | null;
}

type Fields = Readonly<Record<string, unknown>>;

const isFields = (candidate: unknown): candidate is Fields =>
  typeof candidate === "object" && candidate !== null && !Array.isArray(candidate);

const readString = (fields: Fields, key: string): string | undefined => {
  const value = fields[key];
  return typeof value === "string" ? value : undefined;
};

const readMatching = (fields: Fields, key: string, pattern: RegExp): string | null => {
  const value = readString(fields, key);
  return value !== undefined && pattern.test(value) ? value : null;
};

const isEventName = (candidate: string | undefined): candidate is EventName =>
  EVENT_NAMES.some((name) => name === candidate);

const readPath = (fields: Fields): SitePath | undefined => {
  const value = readString(fields, "path");
  return value?.startsWith("/") === true && !value.startsWith("//") && value.length <= 200
    ? parseSitePath(value)
    : undefined;
};

const readLang = (fields: Fields): Locale | null => {
  const value = readString(fields, "lang");
  return value !== undefined && isLocale(value) ? value : null;
};

const readName = (fields: Fields, kind: string): EventName | null | undefined => {
  const name = readString(fields, "name");
  if (kind === "pageview") return null;
  return isEventName(name) ? name : undefined;
};

export const parseTrackedEvent = (raw: unknown): TrackedEvent | undefined => {
  if (!isFields(raw)) return undefined;
  const kind = readString(raw, "kind");
  const path = readPath(raw);
  const name = kind === undefined ? undefined : readName(raw, kind);
  if ((kind !== "pageview" && kind !== "event") || path === undefined || name === undefined)
    return undefined;
  return {
    kind,
    path,
    name,
    referrerHost: readMatching(raw, "referrerHost", /^[a-z0-9.-]{1,100}$/u),
    ref: readMatching(raw, "ref", /^[a-z0-9_-]{1,60}$/iu),
    lang: readLang(raw),
  };
};
