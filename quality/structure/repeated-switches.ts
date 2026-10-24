import { Node, SyntaxKind, TypeFormatFlags, type SourceFile } from "ts-morph";
import { createFinding, type Finding } from "./finding.ts";

interface Branching {
  readonly node: Node;
  readonly typeKey: string;
}

const describeLiteralUnion = (expression: Node): string | undefined => {
  const type = expression.getType();
  const isLiteralUnion =
    type.isUnion() && type.getUnionTypes().every((member) => member.isLiteral());
  return isLiteralUnion ? type.getText(expression, TypeFormatFlags.NoTruncation) : undefined;
};

const readEqualityOperand = (condition: Node): Node | undefined => {
  if (!Node.isBinaryExpression(condition)) return undefined;
  const operator = condition.getOperatorToken().getKind();
  const isEquality =
    operator === SyntaxKind.EqualsEqualsEqualsToken ||
    operator === SyntaxKind.ExclamationEqualsEqualsToken;
  return isEquality ? condition.getLeft() : undefined;
};

const isElseIf = (statement: Node): boolean => Node.isIfStatement(statement.getParent());

const toSwitchBranching = (node: Node): Branching[] => {
  if (!Node.isSwitchStatement(node)) return [];
  const typeKey = describeLiteralUnion(node.getExpression());
  return typeKey === undefined ? [] : [{ node, typeKey }];
};

const toIfChainBranching = (node: Node): Branching[] => {
  if (!Node.isIfStatement(node) || isElseIf(node) || !Node.isIfStatement(node.getElseStatement()))
    return [];
  const operand = readEqualityOperand(node.getExpression());
  const typeKey = operand === undefined ? undefined : describeLiteralUnion(operand);
  return typeKey === undefined ? [] : [{ node, typeKey }];
};

const listBranchings = (file: SourceFile): readonly Branching[] =>
  file
    .getDescendants()
    .flatMap((node) => [...toSwitchBranching(node), ...toIfChainBranching(node)]);

export const findRepeatedSwitches = (files: readonly SourceFile[]): readonly Finding[] => {
  const branchings = files.flatMap(listBranchings);
  return branchings
    .filter((branching, index) =>
      branchings.slice(0, index).some((earlier) => earlier.typeKey === branching.typeKey),
    )
    .map((branching) =>
      createFinding(
        "repeated-switches",
        branching.node,
        `Branches on ${branching.typeKey} again. Keep one lookup (a Record keyed by the union) and reuse it.`,
      ),
    );
};
