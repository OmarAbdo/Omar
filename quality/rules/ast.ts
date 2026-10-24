import { AST_NODE_TYPES, type TSESTree } from "@typescript-eslint/utils";

export type FunctionNode =
  TSESTree.ArrowFunctionExpression | TSESTree.FunctionDeclaration | TSESTree.FunctionExpression;

const isNode = (candidate: unknown): candidate is TSESTree.Node =>
  typeof candidate === "object" &&
  candidate !== null &&
  "type" in candidate &&
  typeof candidate.type === "string";

const toList = (child: unknown): readonly unknown[] => (Array.isArray(child) ? child : [child]);

const listChildren = (node: TSESTree.Node): readonly TSESTree.Node[] =>
  Object.entries(node)
    .filter(([key]) => key !== "parent")
    .flatMap(([, child]: readonly [string, unknown]) => toList(child))
    .filter(isNode);

const isNestedFunction = (node: TSESTree.Node): boolean =>
  node.type === AST_NODE_TYPES.ArrowFunctionExpression ||
  node.type === AST_NODE_TYPES.FunctionDeclaration ||
  node.type === AST_NODE_TYPES.FunctionExpression;

/** Every descendant of `root`, depth first, without entering nested functions. */
export const listDescendants = (root: TSESTree.Node): readonly TSESTree.Node[] =>
  listChildren(root).flatMap((child) =>
    isNestedFunction(child) ? [child] : [child, ...listDescendants(child)],
  );

export const countBy = <Entry>(
  entries: readonly Entry[],
  keyOf: (entry: Entry) => string,
): ReadonlyMap<string, number> =>
  entries.reduce(
    (counts, entry) => new Map(counts).set(keyOf(entry), (counts.get(keyOf(entry)) ?? 0) + 1),
    new Map<string, number>(),
  );

export const readIdentifierName = (node: TSESTree.Node): string | undefined =>
  node.type === AST_NODE_TYPES.Identifier ? node.name : undefined;
