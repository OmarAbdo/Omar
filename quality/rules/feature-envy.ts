import { AST_NODE_TYPES, type TSESTree } from "@typescript-eslint/utils";
import { countBy, listDescendants, type FunctionNode } from "./ast.ts";
import { createRule } from "./create-rule.ts";

const MAX_FOREIGN_MEMBERS = 3;

const isLocalSource = (source: string): boolean => source.startsWith(".") || source.startsWith("/");

const listLocalImportNames = (program: TSESTree.Program): ReadonlySet<string> =>
  new Set(
    program.body
      .filter((statement) => statement.type === AST_NODE_TYPES.ImportDeclaration)
      .filter((declaration) => isLocalSource(declaration.source.value))
      .flatMap((declaration) => declaration.specifiers.map((specifier) => specifier.local.name)),
  );

interface ForeignRead {
  readonly owner: string;
  readonly member: string;
}

const toForeignRead = (node: TSESTree.Node, imports: ReadonlySet<string>): ForeignRead[] =>
  node.type === AST_NODE_TYPES.MemberExpression &&
  !node.computed &&
  node.object.type === AST_NODE_TYPES.Identifier &&
  node.property.type === AST_NODE_TYPES.Identifier &&
  imports.has(node.object.name)
    ? [{ owner: node.object.name, member: node.property.name }]
    : [];

const findEnviedOwner = (
  target: FunctionNode,
  imports: ReadonlySet<string>,
): string | undefined => {
  const distinctReads = [
    ...new Map(
      listDescendants(target.body)
        .flatMap((node) => toForeignRead(node, imports))
        .map((read) => [`${read.owner}.${read.member}`, read]),
    ).values(),
  ];
  const counts = countBy(distinctReads, (read) => read.owner);
  return [...counts.entries()].find(([, count]) => count > MAX_FOREIGN_MEMBERS)?.[0];
};

export const featureEnvy = createRule({
  name: "feature-envy",
  meta: {
    type: "suggestion",
    docs: { description: "Disallow functions that mostly work on another module's data." },
    messages: {
      envy: "This function reads {{max}}+ members of '{{owner}}'. Move it next to '{{owner}}'.",
    },
    schema: [],
  },
  defaultOptions: [],
  create: (context) => {
    const imports = listLocalImportNames(context.sourceCode.ast);
    const check = (target: FunctionNode): void => {
      const owner = findEnviedOwner(target, imports);
      if (owner !== undefined) {
        context.report({
          node: target,
          messageId: "envy",
          data: { owner, max: MAX_FOREIGN_MEMBERS + 1 },
        });
      }
    };
    return {
      ArrowFunctionExpression: check,
      FunctionDeclaration: check,
      FunctionExpression: check,
    };
  },
});
