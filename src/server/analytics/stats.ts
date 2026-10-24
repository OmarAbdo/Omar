import { timingSafeEqual } from "node:crypto";
import { mergeSummaries, toDayKey, type DaySummary } from "../../lib/analytics/summary.ts";
import type { KeyValueStore } from "./key-value-store.ts";
import { summarizeRawDay } from "./stored-events.ts";

const MAX_DAYS = 92;
const DAY_MS = 86_400_000;

export interface StatsRange {
  readonly from: string;
  readonly to: string;
}

export interface Stats {
  readonly days: readonly DaySummary[];
  readonly total: Omit<DaySummary, "date">;
}

const listDays = (range: StatsRange): readonly string[] => {
  const end = Date.parse(range.to);
  const start = Math.max(Date.parse(range.from), end - (MAX_DAYS - 1) * DAY_MS);
  const count = Number.isNaN(start) || end < start ? 0 : Math.floor((end - start) / DAY_MS) + 1;
  return Array.from({ length: count }, (_, offset) => toDayKey(new Date(start + offset * DAY_MS)));
};

const isDaySummary = (candidate: unknown): candidate is DaySummary =>
  typeof candidate === "object" &&
  candidate !== null &&
  "date" in candidate &&
  "rankings" in candidate;

const readDay = async (store: KeyValueStore, day: string): Promise<DaySummary> => {
  const saved = await store.read(`days/${day}`);
  const parsed: unknown = saved === null ? null : JSON.parse(saved);
  return isDaySummary(parsed) ? parsed : summarizeRawDay(store, day);
};

export const readStats = async (store: KeyValueStore, range: StatsRange): Promise<Stats> => {
  const days = await Promise.all(listDays(range).map(async (day) => readDay(store, day)));
  return { days, total: mergeSummaries(days) };
};

/** Constant-time comparison, so the token can't be guessed one character at a time. */
export const isAuthorized = (header: string | null, token: string): boolean => {
  const given = Buffer.from(header ?? "");
  const expected = Buffer.from(`Bearer ${token}`);
  return token.length > 0 && given.length === expected.length && timingSafeEqual(given, expected);
};
