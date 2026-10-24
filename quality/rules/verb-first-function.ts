import { AST_NODE_TYPES, type TSESTree } from "@typescript-eslint/utils";
import { createRule } from "./create-rule.ts";

const VERBS = [
  "summarize",
  "show",
  "rank",
  "open",
  "compact",
  "classify",
  "add",
  "apply",
  "are",
  "assert",
  "build",
  "can",
  "check",
  "collect",
  "compare",
  "compute",
  "count",
  "create",
  "decode",
  "describe",
  "detect",
  "encode",
  "ensure",
  "escape",
  "extract",
  "fetch",
  "filter",
  "find",
  "format",
  "get",
  "group",
  "handle",
  "has",
  "hash",
  "is",
  "join",
  "lint",
  "list",
  "load",
  "localize",
  "make",
  "map",
  "measure",
  "merge",
  "normalize",
  "parse",
  "pick",
  "read",
  "record",
  "redirect",
  "reduce",
  "register",
  "remove",
  "render",
  "repeat",
  "report",
  "request",
  "resolve",
  "run",
  "save",
  "select",
  "send",
  "serialize",
  "serve",
  "should",
  "sort",
  "split",
  "store",
  "strip",
  "to",
  "track",
  "translate",
  "unwrap",
  "update",
  "validate",
  "verify",
  "wait",
  "wrap",
  "write",
];

const VERB_FIRST = new RegExp(`^(?:${VERBS.join("|")})(?:[A-Z0-9]|$)`, "u");

const isFunctionInit = (node: TSESTree.Expression | null): boolean =>
  node?.type === AST_NODE_TYPES.ArrowFunctionExpression ||
  node?.type === AST_NODE_TYPES.FunctionExpression;

const isMissingVerb = (name: string): boolean => /^[a-z]/u.test(name) && !VERB_FIRST.test(name);

export const verbFirstFunction = createRule({
  name: "verb-first-function",
  meta: {
    type: "suggestion",
    docs: { description: "Require function names to start with a verb from the shared list." },
    messages: {
      verb: "'{{name}}' should start with a verb ({{verbs}}…). Names say what a function does.",
    },
    schema: [],
  },
  defaultOptions: [],
  create: (context) => {
    const check = (node: TSESTree.Node, name: string): void => {
      if (isMissingVerb(name)) {
        context.report({
          node,
          messageId: "verb",
          data: { name, verbs: VERBS.slice(0, 6).join(", ") },
        });
      }
    };
    return {
      FunctionDeclaration: (node) => {
        if (node.id !== null) check(node.id, node.id.name);
      },
      VariableDeclarator: (node) => {
        if (node.id.type === AST_NODE_TYPES.Identifier && isFunctionInit(node.init))
          check(node.id, node.id.name);
      },
    };
  },
});
