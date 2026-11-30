import { maxExports } from "./max-exports.ts";
import { ruleTester } from "./rule-tester.ts";

const buildExports = (count: number): string =>
  Array.from(
    { length: count },
    (_, index) => `export const value${String(index)} = ${String(index)};`,
  ).join("\n");

ruleTester.run("max-exports", maxExports, {
  valid: [
    buildExports(5),
    `${buildExports(5)}\nexport interface Shape { readonly size: number }\nexport type Size = number;`,
  ],
  invalid: [
    { code: buildExports(6), errors: [{ messageId: "tooMany" }] },
    {
      code: `${buildExports(4)}\nconst first = 1, second = 2;\nexport { first, second };`,
      errors: [{ messageId: "tooMany" }],
    },
  ],
});
