import { expect, test } from "vitest";
import { parseTrackedEvent } from "./tracked-event.ts";

test("accepts a page view with referrer host, ref code and language", () => {
  expect(
    parseTrackedEvent({
      kind: "pageview",
      path: "/de/",
      referrerHost: "www.linkedin.com",
      ref: "acme-gmbh",
      lang: "de",
    }),
  ).toEqual({
    kind: "pageview",
    path: "/de/",
    name: null,
    referrerHost: "www.linkedin.com",
    ref: "acme-gmbh",
    lang: "de",
  });
});

test("accepts a named event and normalises missing optional fields to null", () => {
  expect(parseTrackedEvent({ kind: "event", path: "/cv/", name: "cv-download" })).toEqual({
    kind: "event",
    path: "/cv/",
    name: "cv-download",
    referrerHost: null,
    ref: null,
    lang: null,
  });
});

test("rejects anything it does not understand", () => {
  expect(parseTrackedEvent(null)).toBeUndefined();
  expect(parseTrackedEvent({ kind: "click", path: "/" })).toBeUndefined();
  expect(parseTrackedEvent({ kind: "pageview", path: "https://evil.example/" })).toBeUndefined();
  expect(parseTrackedEvent({ kind: "event", path: "/", name: "anything" })).toBeUndefined();
  expect(parseTrackedEvent({ kind: "event", path: "/" })).toBeUndefined();
});

test("drops a ref code or referrer that is not plain and short", () => {
  const parsed = parseTrackedEvent({
    kind: "pageview",
    path: "/",
    ref: "<script>",
    referrerHost: "x".repeat(300),
  });
  expect(parsed).toMatchObject({ ref: null, referrerHost: null });
});
