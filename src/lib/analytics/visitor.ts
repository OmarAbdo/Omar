const BOT_SIGNS =
  /bot|crawl|spider|slurp|headless|lighthouse|preview|fetch|curl|wget|python|monitor/iu;

export type Device = "mobile" | "desktop";

export const isBot = (userAgent: string): boolean =>
  userAgent.trim().length === 0 || BOT_SIGNS.test(userAgent);

export const classifyDevice = (userAgent: string): Device =>
  /mobile|iphone|android/iu.test(userAgent) ? "mobile" : "desktop";

/**
 * A daily pseudonym: the same browser on the same day gets the same value, so unique visitors
 * can be counted. The salt changes every day and is deleted afterwards, so yesterday's values
 * can't be linked to anyone, and the IP address itself is never stored.
 */
export const hashVisitor = async (salt: string, ip: string, userAgent: string): Promise<string> => {
  const digest = await crypto.subtle.digest(
    "SHA-256",
    new TextEncoder().encode(`${salt}|${ip}|${userAgent}`),
  );
  return [...new Uint8Array(digest)]
    .slice(0, 8)
    .map((byte) => byte.toString(16).padStart(2, "0"))
    .join("");
};
