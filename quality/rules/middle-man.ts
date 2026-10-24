import { AST_NODE_TYPES, type TSESTree } from "@typescript-eslint/utils";
import { readIdentifierName, type FunctionNode } from "./ast.ts";
import { createRule } from "./create-rule.ts";

const readSingleStatement = (body: TSESTree.BlockStatement): TSESTree.Expression | undefined => {
  const [only, ...rest] = body.body;
  if (only === undefined || rest.length > 0) return undefined;
  if (only.type === AST_NODE_TYPES.ReturnStatement) return only.argument ?? undefined;
  return only.type === AST_NODE_TYPES.ExpressionStatement ? only.expression : undefined;
};

const readForwardedCall = (target: FunctionNode): TSESTree.CallExpression | undefined => {
  const result =
    target.body.type === AST_NODE_TYPES.BlockStatement
      ? readSingleStatement(target.body)
      : target.body;
  return result?.type === AST_NODE_TYPES.CallExpression ? result : undefined;
};

const isSameNameList = (
  left: readonly (string | undefined)[],
  right: readonly (string | undefined)[],
): boolean =>
  left.length === right.length &&
  left.every((name, index) => name !== undefined && name === right[index]);

/** A type predicate adds knowledge the callee lacks, so it is an adapter, not a middle man. */
const isTypePredicate = (target: FunctionNode): boolean => {
  const annotation = target.returnType?.typeAnnotation;
  return annotation?.type === AST_NODE_TYPES.TSTypePredicate;
};

const isPureForward = (target: FunctionNode): boolean => {
  const call = readForwardedCall(target);
  if (call === undefined || target.params.length === 0 || isTypePredicate(target)) return false;
  return isSameNameList(
    target.params.map(readIdentifierName),
    call.arguments.map(readIdentifierName),
  );
};

const isFunctionNode = (node: TSESTree.Node | null): node is FunctionNode =>
  node?.type === AST_NODE_TYPES.ArrowFunctionExpression ||
  node?.type === AST_NODE_TYPES.FunctionExpression;

export const middleMan = createRule({
  name: "middle-man",
  meta: {
    type: "suggestion",
    docs: {
      description:
        "Disallow named functions that only pass their arguments on to another function.",
    },
    messages: {
      middleMan: "This function only forwards its arguments. Call the target directly.",
    },
    schema: [],
  },
  defaultOptions: [],
  create: (context) => {
    const check = (target: FunctionNode): void => {
      if (isPureForward(target)) context.report({ node: target, messageId: "middleMan" });
    };
    return {
      FunctionDeclaration: check,
      VariableDeclarator: (node) => {
        if (isFunctionNode(node.init)) check(node.init);
      },
    };
  },
});
