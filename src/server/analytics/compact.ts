import { toDayKey } from "../../lib/analytics/summary.ts";
import type { KeyValueStore } from "./key-value-store.ts";
import { listEventKeys, summarizeRawDay } from "./stored-events.ts";

const listRawDays = async (store: Pick<KeyValueStore, "listKeys">): Promise<readonly string[]> => {
  const keys = await store.listKeys("events/");
  return [...new Set(keys.map((key) => key.split("/")[1] ?? ""))].filter(Boolean);
};

const compactDay = async (store: KeyValueStore, day: string): Promise<void> => {
  const summary = await summarizeRawDay(store, day);
  await store.write(`days/${day}`, JSON.stringify(summary));
  const keys = await listEventKeys(store, day);
  await Promise.all([...keys, `salts/${day}`].map(async (key) => store.remove(key)));
};

/** Runs daily: every finished day becomes one summary, and its raw events and salt are deleted. */
export const compactFinishedDays = async (store: KeyValueStore, now: Date): Promise<void> => {
  const today = toDayKey(now);
  const finished = (await listRawDays(store)).filter((day) => day < today);
  await Promise.all(finished.map(async (day) => compactDay(store, day)));
};
