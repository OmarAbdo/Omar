import type { Branded } from "./branded.ts";

export type EmailAddress = Branded<string, "EmailAddress">;

const isEmailAddress = (candidate: string): candidate is EmailAddress =>
  /^[^\s@]+@[^\s@.]+(?:\.[^\s@.]+)+$/u.test(candidate);

export const parseEmailAddress = (candidate: string): EmailAddress => {
  if (isEmailAddress(candidate)) return candidate;
  throw new Error(`Not an email address: ${candidate}`);
};
