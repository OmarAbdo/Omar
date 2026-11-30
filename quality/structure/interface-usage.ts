import { Node, SyntaxKind, type ParameterDeclaration, type SourceFile } from "ts-morph";
import { createFinding, type Finding } from "./finding.ts";

const MIN_MEMBERS = 3;
const MIN_USED_SHARE = 0.5;

type FunctionLike = Node & { getParameters: () => ParameterDeclaration[] };

const readTypeDeclaration = (parameter: ParameterDeclaration): Node | undefined => {
  const symbol = parameter.getType().getSymbol();
  return symbol?.getDeclarations()[0];
};

const countDeclaredMembers = (parameter: ParameterDeclaration): number => {
  const declaration = readTypeDeclaration(parameter);
  const isProjectShape =
    Node.isInterfaceDeclaration(declaration) || Node.isTypeLiteral(declaration);
  return isProjectShape && !declaration.getSourceFile().isInNodeModules()
    ? declaration.getProperties().length
    : 0;
};

/** Member names read from the parameter, or undefined when the whole value escapes the function. */
const listUsedMembers = (parameter: ParameterDeclaration): ReadonlySet<string> | undefined => {
  const nameNode = parameter.getNameNode();
  if (Node.isObjectBindingPattern(nameNode))
    return new Set(nameNode.getElements().map((element) => element.getName()));
  const uses = parameter.findReferencesAsNodes().map((reference) => reference.getParent());
  const reads = uses.filter((use) => Node.isPropertyAccessExpression(use));
  return reads.length === uses.length ? new Set(reads.map((read) => read.getName())) : undefined;
};

/** Only declared contracts count: an inline callback's parameter type comes from the collection it walks. */
const checkParameter = (parameter: ParameterDeclaration): Finding[] => {
  const total = parameter.getTypeNode() === undefined ? 0 : countDeclaredMembers(parameter);
  const used = total >= MIN_MEMBERS ? listUsedMembers(parameter) : undefined;
  if (used === undefined || used.size / total >= MIN_USED_SHARE) return [];
  const message = `Uses ${String(used.size)} of ${String(total)} members of its type. Accept a smaller type with only what it needs.`;
  return [createFinding("interface-usage", parameter, message)];
};

const listFunctions = (file: SourceFile): readonly FunctionLike[] => [
  ...file.getDescendantsOfKind(SyntaxKind.FunctionDeclaration),
  ...file.getDescendantsOfKind(SyntaxKind.ArrowFunction),
  ...file.getDescendantsOfKind(SyntaxKind.FunctionExpression),
];

export const findWideInterfaceUse = (files: readonly SourceFile[]): readonly Finding[] =>
  files.flatMap(listFunctions).flatMap((target) => target.getParameters().flatMap(checkParameter));
