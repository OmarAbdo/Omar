import { ESLintUtils } from "@typescript-eslint/utils";

export const createRule = ESLintUtils.RuleCreator(
  (name) => `https://github.com/OmarAbdo/Omar/blob/main/quality/rules/${name}.ts`,
);
