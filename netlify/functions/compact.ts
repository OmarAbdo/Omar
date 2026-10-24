import type { Config } from "@netlify/functions";
import { openBlobStore } from "../../src/server/analytics/blob-store.ts";
import { compactFinishedDays } from "../../src/server/analytics/compact.ts";

export default async (): Promise<void> => {
  await compactFinishedDays(openBlobStore(), new Date());
};

export const config: Config = { schedule: "@daily" };
