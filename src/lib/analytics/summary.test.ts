import { expect, test } from "vitest";
import { parseSitePath } from "../url/site-path.ts";
import { mergeSummaries, summarizeDay, toDayKey, type StoredEvent } from "./summary.ts";

const buildView = (
  path: string,
  visitor: string,
  extra: Partial<StoredEvent> = {},
): StoredEvent => ({
  event: {
    kind: "pageview",
    path: parseSitePath(path),
    name: null,
    referrerHost: null,
    ref: null,
    lang: "en",
  },
  visitor,
  country: "DE",
  city: "Berlin",
  device: "desktop",
  ...extra,
});

test("a day counts unique visitors, page views and ranks what they did", () => {
  const cvClick = buildView("/cv/", "v2");
  const events: readonly StoredEvent[] = [
    buildView("/", "v1"),
    buildView("/", "v2", { country: "AE", city: "Dubai" }),
    buildView("/cv/", "v1", { event: { ...cvClick.event, ref: "acme" } }),
    { ...cvClick, event: { ...cvClick.event, kind: "event", name: "cv-download" } },
  ];
  const summary = summarizeDay("2026-10-24", events);
  expect(summary.visitors).toBe(2);
  expect(summary.pageviews).toBe(3);
  expect(summary.rankings.paths).toEqual([
    { key: "/", count: 2 },
    { key: "/cv/", count: 1 },
  ]);
  expect(summary.rankings.countries).toEqual([
    { key: "DE", count: 2 },
    { key: "AE", count: 1 },
  ]);
  expect(summary.rankings.refs).toEqual([{ key: "acme", count: 1 }]);
  expect(summary.rankings.events).toEqual([{ key: "cv-download", count: 1 }]);
});

test("summaries over several days add up", () => {
  const day = summarizeDay("2026-10-24", [buildView("/", "v1")]);
  const total = mergeSummaries([day, { ...day, date: "2026-10-25" }]);
  expect(total.visitors).toBe(2);
  expect(total.rankings.paths).toEqual([{ key: "/", count: 2 }]);
});

test("day keys are UTC dates", () => {
  expect(toDayKey(new Date("2026-10-24T23:30:00Z"))).toBe("2026-10-24");
});
