/**
 * The rule tables behind eslint.config.ts. Every limit maps to a Fowler smell or a SOLID
 * principle; quality/README.md has the map. Loosening any of them goes through Omar: CI has to pass
 * and he merges by hand.
 */

import type { Linter } from "eslint";

const VAGUE_NAMES = "data|info|obj|tmp|temp|foo|bar|baz|stuff|thing|manager|helper|util|utils|misc";

const DECLARED_NAME =
  ":matches(VariableDeclarator > Identifier.id, FunctionDeclaration > Identifier.id, :function > Identifier.params)";

const sizeRules: Linter.RulesRecord = {
  complexity: ["error", 7],
  "max-depth": ["error", 2],
  "max-lines": ["error", { max: 250, skipBlankLines: true, skipComments: true }],
  "max-lines-per-function": ["error", { max: 40, skipBlankLines: true, skipComments: true }],
  "max-statements": ["error", 15],
  "max-nested-callbacks": ["error", 2],
  "max-params": "off",
  "@typescript-eslint/max-params": ["error", { max: 3 }],
  "no-nested-ternary": "error",
  "no-param-reassign": ["error", { props: true }],
  "id-length": [
    "error",
    {
      min: 3,
      properties: "never",
      exceptions: ["_", "id", "ip", "en", "de", "ar", "to", "x", "y"],
    },
  ],
  "no-restricted-syntax": [
    "error",
    {
      selector: `${DECLARED_NAME}[name=/^(${VAGUE_NAMES})$/]`,
      message: "Vague name. Say what the value is (mysterious name).",
    },
    {
      selector: "TSInterfaceBody[body.length>7]",
      message: "Interfaces have at most 7 members. Split by role (interface segregation).",
    },
    {
      selector: "TSTypeLiteral[members.length>7]",
      message: "Object types have at most 7 members. Split by role (interface segregation).",
    },
  ],
  "sonarjs/cognitive-complexity": ["error", 10],
  "sonarjs/max-switch-cases": ["error", 5],
  "sonarjs/no-duplicate-string": ["error", { threshold: 3 }],
  "sonarjs/no-commented-code": "error",
  "import-x/max-dependencies": ["error", { max: 7, ignoreTypeImports: true }],
  "import-x/no-cycle": "error",
  "quality/feature-envy": "error",
  "quality/max-exports": "error",
  "quality/message-chain": "error",
  "quality/middle-man": "error",
  "quality/primitive-obsession": "error",
  "quality/verb-first-function": "error",
};

const COMPONENTS = "./src/components";
const LAYOUTS = "./src/layouts";
const PAGES = "./src/pages";

/** Layers point one way: pages → layouts/components → content → lib (dependency inversion). */
const layerRules: Linter.RulesRecord = {
  "import-x/no-restricted-paths": [
    "error",
    {
      zones: [
        {
          target: "./src/lib",
          from: [COMPONENTS, LAYOUTS, PAGES, "./src/content"],
          message: "src/lib is pure logic.",
        },
        {
          target: "./src/content",
          from: [COMPONENTS, LAYOUTS, PAGES],
          message: "Content is data; it never imports views.",
        },
        { target: [COMPONENTS, LAYOUTS], from: PAGES, message: "Views never import pages." },
        {
          target: "./src",
          from: "./quality",
          message: "The site never imports the quality tooling.",
        },
        {
          target: "./quality",
          from: "./src",
          message: "The quality tooling never imports the site.",
        },
      ],
    },
  ],
};

export const structureRules: Linter.RulesRecord = { ...sizeRules, ...layerRules };

/** src/lib must not know which framework renders it. */
export const pureLibRules: Linter.RulesRecord = {
  "no-restricted-imports": [
    "error",
    { patterns: [{ regex: "^astro(?:[:/]|$)", message: "src/lib is framework-free." }] },
  ],
};

/** Immutable data and no classes: Mutable Data, Global Data, Refused Bequest and Liskov by construction. */
export const immutabilityRules: Linter.RulesRecord = {
  "functional/immutable-data": ["error", { ignoreImmediateMutation: true }],
  "functional/no-let": "error",
  "functional/no-loop-statements": "error",
  "functional/no-classes": "error",
  "functional/no-this-expressions": "error",
};

export const typeRules: Linter.RulesRecord = {
  "@typescript-eslint/consistent-type-assertions": ["error", { assertionStyle: "never" }],
  "@typescript-eslint/ban-ts-comment": [
    "error",
    { "ts-expect-error": true, "ts-ignore": true, "ts-nocheck": true },
  ],
  "@typescript-eslint/method-signature-style": ["error", "property"],
  "@typescript-eslint/switch-exhaustiveness-check": "error",
  "@typescript-eslint/naming-convention": [
    "error",
    { selector: "default", format: ["camelCase"], leadingUnderscore: "allow" },
    { selector: "variable", format: ["camelCase", "UPPER_CASE", "PascalCase"] },
    { selector: "function", format: ["camelCase", "PascalCase"] },
    { selector: "typeLike", format: ["PascalCase"] },
    {
      selector: ["objectLiteralProperty", "objectLiteralMethod", "typeProperty", "import"],
      format: null,
    },
    {
      selector: ["variable", "parameter"],
      types: ["boolean"],
      format: ["PascalCase"],
      prefix: ["is", "has", "can", "should", "are", "was"],
    },
  ],
  "@eslint-community/eslint-comments/no-use": "error",
};

export const testOverrides: Linter.RulesRecord = {
  "max-lines-per-function": "off",
  "max-statements": "off",
  "max-nested-callbacks": ["error", 3],
  "sonarjs/no-duplicate-string": "off",
  "@typescript-eslint/naming-convention": "off",
};
