import { AST_NODE_TYPES, type TSESTree } from "@typescript-eslint/utils";
import { createRule } from "./create-rule.ts";

const DOMAIN_NAME = /^(?:id|url|href|slug|email)$|(?:Id|Url|Href|Slug|Email)$/u;

const isPlainString = (annotation: TSESTree.TSTypeAnnotation | undefined): boolean =>
  annotation?.typeAnnotation.type === AST_NODE_TYPES.TSStringKeyword;

const readKeyName = (key: TSESTree.PropertyName): string | undefined =>
  key.type === AST_NODE_TYPES.Identifier ? key.name : undefined;

export const primitiveObsession = createRule({
  name: "primitive-obsession",
  meta: {
    type: "suggestion",
    docs: { description: "Require branded types for ids, URLs, slugs and email addresses." },
    messages: {
      primitive: "'{{name}}' is typed as a plain string. Use a branded type (see src/lib/types).",
    },
    schema: [],
  },
  defaultOptions: [],
  create: (context) => {
    const check = (
      node: TSESTree.Node,
      name: string | undefined,
      annotation: TSESTree.TSTypeAnnotation | undefined,
    ): void => {
      if (name !== undefined && DOMAIN_NAME.test(name) && isPlainString(annotation)) {
        context.report({ node, messageId: "primitive", data: { name } });
      }
    };
    return {
      Identifier: (node) => {
        if (node.typeAnnotation !== undefined) check(node, node.name, node.typeAnnotation);
      },
      TSPropertySignature: (node) => {
        check(node, readKeyName(node.key), node.typeAnnotation);
      },
    };
  },
});
