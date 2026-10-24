import type { Config } from "@netlify/functions";
import { openBlobStore } from "../../src/server/analytics/blob-store.ts";
import { isAuthorized, readStats } from "../../src/server/analytics/stats.ts";

const DAY_MS = 86_400_000;

export default async (request: Request): Promise<Response> => {
  if (!isAuthorized(request.headers.get("authorization"), process.env["ANALYTICS_TOKEN"] ?? "")) {
    return new Response(null, { status: 401 });
  }
  const { searchParams } = new URL(request.url);
  const today = new Date().toISOString().slice(0, 10);
  const range = {
    from: searchParams.get("from") ?? new Date(Date.now() - 29 * DAY_MS).toISOString().slice(0, 10),
    to: searchParams.get("to") ?? today,
  };
  return Response.json(await readStats(openBlobStore(), range), {
    headers: { "cache-control": "no-store" },
  });
};

export const config: Config = { path: "/api/stats" };
