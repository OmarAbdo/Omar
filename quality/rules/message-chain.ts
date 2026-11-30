import { AST_NODE_TYPES, type TSESTree } from "@typescript-eslint/utils";
import { createRule } from "./create-rule.ts";

const MAX_HOPS = 2;

/** Calls that act on the same collection or string rather than walking to another object. */
const FLUENT_MEMBERS = new Set([
  "at",
  "catch",
  "concat",
  "endsWith",
  "entries",
  "every",
  "filter",
  "finally",
  "find",
  "findIndex",
  "flatMap",
  "includes",
  "join",
  "keys",
  "length",
  "map",
  "padEnd",
  "padStart",
  "reduce",
  "replace",
  "replaceAll",
  "slice",
  "some",
  "split",
  "startsWith",
  "then",
  "toLowerCase",
  "toReversed",
  "toSorted",
  "toUpperCase",
  "trim",
  "values",
]);

const isCountedHop = (node: TSESTree.MemberExpression): boolean =>
  !node.computed &&
  node.property.type === AST_NODE_TYPES.Identifier &&
  !FLUENT_MEMBERS.has(node.property.name);

const unwrapCall = (node: TSESTree.Expression): TSESTree.Expression =>
  node.type === AST_NODE_TYPES.CallExpression ? unwrapCall(node.callee) : node;

const readInner = (node: TSESTree.MemberExpression): TSESTree.Expression => unwrapCall(node.object);

const countHops = (node: TSESTree.Expression): number =>
  node.type === AST_NODE_TYPES.MemberExpression
    ? Number(isCountedHop(node)) + countHops(readInner(node))
    : 0;

export const messageChain = createRule({
  name: "message-chain",
  meta: {
    type: "suggestion",
    docs: {
      description: `Disallow chains that walk through more than ${String(MAX_HOPS)} objects.`,
    },
    messages: {
      chain:
        "Message chain of {{hops}} hops (max {{max}}). Ask the nearest object for what you need instead of walking through it.",
    },
    schema: [],
  },
  defaultOptions: [],
  create: (context) => ({
    MemberExpression: (node) => {
      const hops = countHops(node);
      const isFirstCrossing = hops > MAX_HOPS && countHops(readInner(node)) <= MAX_HOPS;
      if (isFirstCrossing) {
        context.report({ node, messageId: "chain", data: { hops, max: MAX_HOPS } });
      }
    },
  }),
});
