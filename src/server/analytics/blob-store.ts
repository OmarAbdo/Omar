import { getStore } from "@netlify/blobs";
import type { KeyValueStore } from "./key-value-store.ts";

/** The analytics store on Netlify Blobs. Strong consistency, so a summary sees every event. */
export const openBlobStore = (): KeyValueStore => {
  const store = getStore({ name: "analytics", consistency: "strong" });
  return {
    read: async (key) => store.get(key, { type: "text" }),
    write: async (key, value) => {
      await store.set(key, value);
    },
    listKeys: async (prefix) => (await store.list({ prefix })).blobs.map((blob) => blob.key),
    remove: async (key) => store.delete(key),
  };
};
