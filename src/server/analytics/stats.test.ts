import { expect, test } from "vitest";
import { handleCollect } from "./collect.ts";
import { compactFinishedDays } from "./compact.ts";
import { createMemoryStore } from "./key-value-store.ts";
import { isAuthorized, readStats } from "./stats.ts";

const CHROME =
  "Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 Chrome/141.0 Safari/537.36";

const collectAt = async (
  store: ReturnType<typeof createMemoryStore>,
  iso: string,
  body: unknown,
): Promise<void> => {
  await handleCollect(
    {
      body: JSON.stringify(body),
      userAgent: CHROME,
      ip: "203.0.113.7",
      country: "AE",
      city: "Dubai",
      now: new Date(iso),
    },
    store,
  );
};

test("stats cover finished days from summaries and today from raw events", async () => {
  const store = createMemoryStore();
  await collectAt(store, "2026-10-23T09:00:00Z", { kind: "pageview", path: "/ar/" });
  await collectAt(store, "2026-10-23T09:05:00Z", {
    kind: "event",
    path: "/cv/",
    name: "cv-download",
  });
  await collectAt(store, "2026-10-24T09:00:00Z", { kind: "pageview", path: "/" });
  await compactFinishedDays(store, new Date("2026-10-24T12:00:00Z"));

  expect(await store.listKeys("events/2026-10-23/")).toEqual([]);
  expect(await store.listKeys("salts/2026-10-23")).toEqual([]);

  const stats = await readStats(store, { from: "2026-10-23", to: "2026-10-24" });
  expect(stats.days.map((day) => [day.date, day.pageviews])).toEqual([
    ["2026-10-23", 1],
    ["2026-10-24", 1],
  ]);
  const { rankings } = stats.total;
  expect(rankings.events).toEqual([{ key: "cv-download", count: 1 }]);
  expect(rankings.cities).toEqual([{ key: "Dubai", count: 2 }]);
});

test("a range longer than 92 days or written backwards is cut down safely", async () => {
  const stats = await readStats(createMemoryStore(), { from: "2026-01-01", to: "2026-12-31" });
  expect(stats.days).toHaveLength(92);
  expect(
    (await readStats(createMemoryStore(), { from: "2026-10-24", to: "2026-10-01" })).days,
  ).toEqual([]);
});

test("only the exact bearer token opens the stats", () => {
  expect(isAuthorized("Bearer s3cret-token", "s3cret-token")).toBe(true);
  expect(isAuthorized("Bearer s3cret-tokeN", "s3cret-token")).toBe(false);
  expect(isAuthorized(null, "s3cret-token")).toBe(false);
  expect(isAuthorized("Bearer ", "")).toBe(false);
});
