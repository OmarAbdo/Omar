import comments from "@eslint-community/eslint-plugin-eslint-comments/configs";
import javascript from "@eslint/js";
import astro from "eslint-plugin-astro";
import functional from "eslint-plugin-functional";
import { createNodeResolver, importX } from "eslint-plugin-import-x";
import sonarjs from "eslint-plugin-sonarjs";
import type { ESLint, Linter } from "eslint";
import { defineConfig, globalIgnores } from "eslint/config";
import globals from "globals";
import tseslint from "typescript-eslint";
import {
  immutabilityRules,
  pureLibRules,
  structureRules,
  testOverrides,
  typeRules,
} from "./quality/eslint/rule-sets.ts";
import { readExceptions } from "./quality/exceptions.ts";
import { qualityPlugin } from "./quality/rules/index.ts";

const isFlatConfig = (candidate: unknown): candidate is Linter.Config =>
  typeof candidate === "object" &&
  candidate !== null &&
  !Array.isArray(candidate) &&
  !("extends" in candidate);

/** typescript-eslint's rule types and ESLint core's differ in detail; check the shape at load time instead of casting. */
const isPlugin = (candidate: unknown): candidate is ESLint.Plugin =>
  typeof candidate === "object" && candidate !== null && "rules" in candidate;

const sonarRecommended = sonarjs.configs?.["recommended"];
if (!isFlatConfig(sonarRecommended))
  throw new Error("eslint-plugin-sonarjs no longer ships a flat recommended config.");
if (!isPlugin(qualityPlugin)) throw new Error("quality/rules does not export an ESLint plugin.");

const exceptionOverrides = readExceptions().eslint.map((exception): Linter.Config => ({
  files: [...exception.files],
  rules: { [exception.rule]: "off" },
}));

export default defineConfig(
  globalIgnores([
    "dist/",
    ".astro/",
    "public/",
    "reports/",
    "quality/fixtures/",
    "test-results/",
    "playwright-report/",
  ]),
  javascript.configs.recommended,
  tseslint.configs.strictTypeChecked,
  tseslint.configs.stylisticTypeChecked,
  sonarRecommended,
  comments.recommended,
  astro.configs["flat/recommended"],
  {
    languageOptions: {
      globals: { ...globals.node, ...globals.browser },
      parserOptions: { projectService: true, extraFileExtensions: [".astro"] },
    },
    plugins: { functional, "import-x": importX, quality: qualityPlugin },
    settings: {
      "import-x/resolver-next": [createNodeResolver({ extensions: [".ts", ".js", ".astro"] })],
    },
    linterOptions: { reportUnusedDisableDirectives: "error", noInlineConfig: true },
    rules: { ...structureRules, ...immutabilityRules, ...typeRules },
  },
  { files: ["src/lib/**"], rules: pureLibRules },
  { files: ["**/*.astro"], ...tseslint.configs.disableTypeChecked },
  { files: ["**/*.test.ts", "tests/**/*.ts"], rules: testOverrides },
  ...exceptionOverrides,
);
