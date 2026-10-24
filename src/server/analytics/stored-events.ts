import { summarizeDay, type DaySummary, type StoredEvent } from "../../lib/analytics/summary.ts";
import { parseTrackedEvent } from "../../lib/analytics/tracked-event.ts";
import type { KeyValueStore } from "./key-value-store.ts";

const readNullableString = (value: unknown): string | null =>
  typeof value === "string" ? value : null;

type Fields = Readonly<Record<string, unknown>>;

const readFields = (text: string | null): Fields | undefined => {
  const raw: unknown = text === null ? null : JSON.parse(text);
  return typeof raw === "object" && raw !== null && !Array.isArray(raw) ? { ...raw } : undefined;
};

/** Events were written by this code, but the store is still outside input: check the shape. */
const parseStoredEvent = (text: string | null): StoredEvent[] => {
  const fields = readFields(text);
  const event = parseTrackedEvent(fields?.["event"]);
  const visitor = fields?.["visitor"];
  if (fields === undefined || event === undefined || typeof visitor !== "string") return [];
  return [
    {
      event,
      visitor,
      country: readNullableString(fields["country"]),
      city: readNullableString(fields["city"]),
      device: fields["device"] === "mobile" ? "mobile" : "desktop",
    },
  ];
};

export const listEventKeys = (
  store: Pick<KeyValueStore, "listKeys">,
  day: string,
): Promise<readonly string[]> => store.listKeys(`events/${day}/`);

export const summarizeRawDay = async (store: KeyValueStore, day: string): Promise<DaySummary> => {
  const keys = await listEventKeys(store, day);
  const texts = await Promise.all(keys.map(async (key) => store.read(key)));
  return summarizeDay(day, texts.flatMap(parseStoredEvent));
};
