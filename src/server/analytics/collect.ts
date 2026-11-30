import { toDayKey, type StoredEvent } from "../../lib/analytics/summary.ts";
import { parseTrackedEvent } from "../../lib/analytics/tracked-event.ts";
import { classifyDevice, hashVisitor, isBot } from "../../lib/analytics/visitor.ts";
import type { KeyValueStore } from "./key-value-store.ts";

const MAX_BODY = 2048;

export interface CollectRequest {
  readonly body: string;
  readonly userAgent: string;
  readonly ip: string;
  readonly country: string | null;
  readonly city: string | null;
  readonly now: Date;
}

const parseJson = (text: string): unknown => {
  try {
    return JSON.parse(text);
  } catch {
    return undefined;
  }
};

/** Today's salt, created on the first visit of the day and deleted when the day is compacted. */
const readSalt = async (store: KeyValueStore, day: string): Promise<string> => {
  const key = `salts/${day}`;
  const existing = await store.read(key);
  if (existing !== null) return existing;
  const salt = crypto.randomUUID();
  await store.write(key, salt);
  return salt;
};

const buildStoredEvent = async (
  request: CollectRequest,
  store: KeyValueStore,
): Promise<StoredEvent | undefined> => {
  const event = parseTrackedEvent(parseJson(request.body));
  if (event === undefined) return undefined;
  const salt = await readSalt(store, toDayKey(request.now));
  return {
    event,
    visitor: await hashVisitor(salt, request.ip, request.userAgent),
    country: request.country,
    city: request.city,
    device: classifyDevice(request.userAgent),
  };
};

/** Returns the HTTP status for the beacon. The body is never echoed back. */
export const handleCollect = async (
  request: CollectRequest,
  store: KeyValueStore,
): Promise<number> => {
  if (request.body.length > MAX_BODY) return 413;
  if (isBot(request.userAgent)) return 204;
  const stored = await buildStoredEvent(request, store);
  if (stored === undefined) return 400;
  const key = `events/${toDayKey(request.now)}/${request.now.toISOString()}-${crypto.randomUUID()}`;
  await store.write(key, JSON.stringify(stored));
  return 202;
};
