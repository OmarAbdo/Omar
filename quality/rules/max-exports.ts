import { AST_NODE_TYPES, type TSESTree } from "@typescript-eslint/utils";
import { createRule } from "./create-rule.ts";

const MAX_EXPORTS = 5;

const TYPE_DECLARATIONS = new Set<string>([
  AST_NODE_TYPES.TSInterfaceDeclaration,
  AST_NODE_TYPES.TSTypeAliasDeclaration,
]);

const countNamedExport = (node: TSESTree.ExportNamedDeclaration): number => {
  if (node.exportKind === "type") return 0;
  if (node.declaration === null)
    return node.specifiers.filter((specifier) => specifier.exportKind !== "type").length;
  if (TYPE_DECLARATIONS.has(node.declaration.type)) return 0;
  return node.declaration.type === AST_NODE_TYPES.VariableDeclaration
    ? node.declaration.declarations.length
    : 1;
};

const countValueExports = (statement: TSESTree.ProgramStatement): number => {
  if (statement.type === AST_NODE_TYPES.ExportDefaultDeclaration) return 1;
  return statement.type === AST_NODE_TYPES.ExportNamedDeclaration ? countNamedExport(statement) : 0;
};

export const maxExports = createRule({
  name: "max-exports",
  meta: {
    type: "suggestion",
    docs: { description: `Limit a module to ${String(MAX_EXPORTS)} exported values.` },
    messages: {
      tooMany: "This module exports {{count}} values (max {{max}}). Split it by responsibility.",
    },
    schema: [],
  },
  defaultOptions: [],
  create: (context) => ({
    Program: (program) => {
      const count = program.body.reduce((sum, statement) => sum + countValueExports(statement), 0);
      if (count > MAX_EXPORTS)
        context.report({ node: program, messageId: "tooMany", data: { count, max: MAX_EXPORTS } });
    },
  }),
});
