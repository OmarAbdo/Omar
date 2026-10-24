import { RuleTester } from "@typescript-eslint/rule-tester";

/** Uses Vitest's describe/it/afterAll through `globals: true` in vitest.config.ts. */
export const ruleTester = new RuleTester();
