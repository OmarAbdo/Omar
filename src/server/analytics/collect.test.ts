import { expect, test } from "vitest";
import { handleCollect, type CollectRequest } from "./collect.ts";
import { createMemoryStore } from "./key-value-store.ts";

const CHROME =
  "Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 Chrome/141.0 Safari/537.36";

const request = (body: unknown, overrides: Partial<CollectRequest> = {}): CollectRequest => ({
  body: JSON.stringify(body),
  userAgent: CHROME,
  ip: "203.0.113.7",
  country: "DE",
  city: "Berlin",
  now: new Date("2026-10-24T10:00:00Z"),
  ...overrides,
});

test("stores a page view under its day with a pseudonym and no IP", async () => {
  const store = createMemoryStore();
  const status = await handleCollect(request({ kind: "pageview", path: "/", ref: "acme" }), store);
  expect(status).toBe(202);
  const keys = await store.listKeys("events/2026-10-24/");
  expect(keys).toHaveLength(1);
  const stored = await store.read(keys[0] ?? "");
  expect(stored).toContain('"ref":"acme"');
  expect(stored).not.toContain("203.0.113.7");
});

test("one browser on one day is one visitor", async () => {
  const store = createMemoryStore();
  await handleCollect(request({ kind: "pageview", path: "/" }), store);
  await handleCollect(request({ kind: "pageview", path: "/cv/" }), store);
  const keys = await store.listKeys("events/2026-10-24/");
  const visitors = await Promise.all(
    keys.map(async (key) => {
      const stored: unknown = JSON.parse((await store.read(key)) ?? "{}");
      return typeof stored === "object" && stored !== null && "visitor" in stored
        ? stored.visitor
        : null;
    }),
  );
  expect(new Set(visitors).size).toBe(1);
});

test("ignores bots, rejects junk and oversized bodies", async () => {
  const store = createMemoryStore();
  expect(
    await handleCollect(
      request({ kind: "pageview", path: "/" }, { userAgent: "Googlebot/2.1" }),
      store,
    ),
  ).toBe(204);
  expect(await handleCollect(request("not json at all"), store)).toBe(400);
  expect(await handleCollect({ ...request({}), body: "{oops" }, store)).toBe(400);
  expect(
    await handleCollect(request({ kind: "pageview", path: "/", pad: "x".repeat(5000) }), store),
  ).toBe(413);
  expect(await store.listKeys("events/")).toEqual([]);
});
