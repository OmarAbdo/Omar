import { expect, test } from "vitest";
import { parseEmailAddress } from "./email-address.ts";

test("accepts plain addresses and rejects anything else", () => {
  expect(parseEmailAddress("omar.abdo.jobs@gmail.com")).toBe("omar.abdo.jobs@gmail.com");
  expect(() => parseEmailAddress("omar@")).toThrow();
  expect(() => parseEmailAddress("omar @example.com")).toThrow();
});
