import { Node, SyntaxKind, type SourceFile } from "ts-morph";
import { compareText } from "../compare-text.ts";
import { createFinding, type Finding } from "./finding.ts";

const MIN_CLUMP = 3;

interface FieldGroup {
  readonly owner: Node;
  readonly fields: ReadonlySet<string>;
}

const describeField = (node: Node): string | undefined =>
  Node.isPropertySignature(node) || Node.isParameterDeclaration(node)
    ? `${node.getName()}: ${node.getType().getText(node)}`
    : undefined;

const toGroup = (owner: Node, members: readonly Node[]): FieldGroup => ({
  owner,
  fields: new Set(members.map(describeField).filter((field) => field !== undefined)),
});

const listGroups = (file: SourceFile): readonly FieldGroup[] => [
  ...file
    .getDescendantsOfKind(SyntaxKind.InterfaceDeclaration)
    .map((node) => toGroup(node, node.getProperties())),
  ...file
    .getDescendantsOfKind(SyntaxKind.TypeLiteral)
    .map((node) => toGroup(node, node.getProperties())),
  ...[
    ...file.getDescendantsOfKind(SyntaxKind.FunctionDeclaration),
    ...file.getDescendantsOfKind(SyntaxKind.ArrowFunction),
  ].map((node) => toGroup(node, node.getParameters())),
];

const listShared = (left: FieldGroup, right: FieldGroup): readonly string[] =>
  [...left.fields].filter((field) => right.fields.has(field)).toSorted(compareText);

const describeLocation = (node: Node): string => {
  const file = node.getSourceFile();
  return `${file.getBaseName()}:${String(node.getStartLineNumber())}`;
};

const findClumpsWith = (group: FieldGroup, later: readonly FieldGroup[]): readonly Finding[] =>
  later
    .map((other) => ({ other, shared: listShared(group, other) }))
    .filter(({ shared }) => shared.length >= MIN_CLUMP)
    .map(({ other, shared }) =>
      createFinding(
        "data-clumps",
        other.owner,
        `Fields {${shared.join(", ")}} also travel together at ${describeLocation(group.owner)}. Give them one type.`,
      ),
    );

export const findDataClumps = (files: readonly SourceFile[]): readonly Finding[] => {
  const groups = files.flatMap(listGroups).filter((group) => group.fields.size >= MIN_CLUMP);
  return groups.flatMap((group, index) => findClumpsWith(group, groups.slice(index + 1)));
};
