import type { TrackedEvent } from "./tracked-event.ts";
import type { Device } from "./visitor.ts";

/** One event as stored: what happened, the day's visitor pseudonym and a coarse place. */
export interface StoredEvent {
  readonly event: TrackedEvent;
  readonly visitor: string;
  readonly country: string | null;
  readonly city: string | null;
  readonly device: Device;
}

export interface Ranked {
  readonly key: string;
  readonly count: number;
}

export interface Rankings {
  readonly paths: readonly Ranked[];
  readonly referrers: readonly Ranked[];
  readonly refs: readonly Ranked[];
  readonly countries: readonly Ranked[];
  readonly cities: readonly Ranked[];
  readonly devices: readonly Ranked[];
  readonly events: readonly Ranked[];
}

export interface DaySummary {
  readonly date: string;
  /** Unique pseudonyms that day. Across days this sums, so one person on two days counts twice. */
  readonly visitors: number;
  readonly pageviews: number;
  readonly rankings: Rankings;
}

const RANK_LIMIT = 50;

export const toDayKey = (moment: Date): string => moment.toISOString().slice(0, 10);

const rankCounts = (counts: ReadonlyMap<string, number>): readonly Ranked[] =>
  [...counts.entries()]
    .map(([key, count]) => ({ key, count }))
    .toSorted((left, right) => right.count - left.count || left.key.localeCompare(right.key))
    .slice(0, RANK_LIMIT);

const countKeys = (keys: readonly (string | null)[]): ReadonlyMap<string, number> =>
  keys
    .filter((key) => key !== null)
    .reduce(
      (counts, key) => new Map(counts).set(key, (counts.get(key) ?? 0) + 1),
      new Map<string, number>(),
    );

const rankBy = (
  events: readonly StoredEvent[],
  keyOf: (stored: StoredEvent) => string | null,
): readonly Ranked[] => rankCounts(countKeys(events.map(keyOf)));

const isPageview = ({ event }: Pick<StoredEvent, "event">): boolean => event.kind === "pageview";

const rankPageviews = (views: readonly StoredEvent[]): Omit<Rankings, "events"> => ({
  paths: rankBy(views, ({ event }) => event.path),
  referrers: rankBy(views, ({ event }) => event.referrerHost),
  refs: rankBy(views, ({ event }) => event.ref),
  countries: rankBy(views, (stored) => stored.country),
  cities: rankBy(views, (stored) => stored.city),
  devices: rankBy(views, (stored) => stored.device),
});

export const summarizeDay = (date: string, events: readonly StoredEvent[]): DaySummary => {
  const views = events.filter(isPageview);
  return {
    date,
    visitors: new Set(events.map((stored) => stored.visitor)).size,
    pageviews: views.length,
    rankings: {
      ...rankPageviews(views),
      events: rankBy(
        events.filter((stored) => !isPageview(stored)),
        ({ event }) => event.name,
      ),
    },
  };
};

const mergeRanked = (lists: readonly (readonly Ranked[])[]): readonly Ranked[] =>
  rankCounts(
    lists
      .flat()
      .reduce(
        (counts, { key, count }) => new Map(counts).set(key, (counts.get(key) ?? 0) + count),
        new Map<string, number>(),
      ),
  );

const mergeRankings = (days: readonly DaySummary[]): Rankings => {
  const merge = (key: keyof Rankings): readonly Ranked[] =>
    mergeRanked(days.map(({ rankings }) => rankings[key]));
  return {
    paths: merge("paths"),
    referrers: merge("referrers"),
    refs: merge("refs"),
    countries: merge("countries"),
    cities: merge("cities"),
    devices: merge("devices"),
    events: merge("events"),
  };
};

export const mergeSummaries = (days: readonly DaySummary[]): Omit<DaySummary, "date"> => ({
  visitors: days.reduce((sum, day) => sum + day.visitors, 0),
  pageviews: days.reduce((sum, day) => sum + day.pageviews, 0),
  rankings: mergeRankings(days),
});
