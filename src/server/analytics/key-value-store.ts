/** The storage the analytics needs. Netlify Blobs in production, a Map in tests. */
export interface KeyValueStore {
  readonly read: (key: string) => Promise<string | null>;
  readonly write: (key: string, value: string) => Promise<void>;
  readonly listKeys: (prefix: string) => Promise<readonly string[]>;
  readonly remove: (key: string) => Promise<void>;
}

export const createMemoryStore = (): KeyValueStore => {
  const entries = new Map<string, string>();
  return {
    read: (key) => Promise.resolve(entries.get(key) ?? null),
    write: async (key, value) => {
      await Promise.resolve(entries.set(key, value));
    },
    listKeys: (prefix) =>
      Promise.resolve([...entries.keys()].filter((key) => key.startsWith(prefix))),
    remove: async (key) => {
      await Promise.resolve(entries.delete(key));
    },
  };
};
