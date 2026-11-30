import type { TSESLint } from "@typescript-eslint/utils";
import { featureEnvy } from "./feature-envy.ts";
import { maxExports } from "./max-exports.ts";
import { messageChain } from "./message-chain.ts";
import { middleMan } from "./middle-man.ts";
import { primitiveObsession } from "./primitive-obsession.ts";
import { verbFirstFunction } from "./verb-first-function.ts";

export const qualityPlugin: TSESLint.FlatConfig.Plugin = {
  meta: { name: "quality" },
  rules: {
    "feature-envy": featureEnvy,
    "max-exports": maxExports,
    "message-chain": messageChain,
    "middle-man": middleMan,
    "primitive-obsession": primitiveObsession,
    "verb-first-function": verbFirstFunction,
  },
};
