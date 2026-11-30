import type { Config, Context } from "@netlify/functions";
import { openBlobStore } from "../../src/server/analytics/blob-store.ts";
import { handleCollect } from "../../src/server/analytics/collect.ts";

export default async (request: Request, context: Context): Promise<Response> => {
  if (request.method !== "POST") return new Response(null, { status: 405 });
  const { geo } = context;
  const status = await handleCollect(
    {
      body: await request.text(),
      userAgent: request.headers.get("user-agent") ?? "",
      ip: context.ip,
      country: geo.country?.code ?? null,
      city: geo.city ?? null,
      now: new Date(),
    },
    openBlobStore(),
  );
  return new Response(null, { status });
};

export const config: Config = { path: "/api/collect" };
