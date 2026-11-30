import type { Node } from "ts-morph";

export interface Finding {
  readonly rule: string;
  readonly file: string;
  readonly line: number;
  readonly message: string;
}

export const createFinding = (rule: string, node: Node, message: string): Finding => ({
  rule,
  file: node.getSourceFile().getFilePath(),
  line: node.getStartLineNumber(),
  message,
});

export const formatFinding = (finding: Finding, root: string): string =>
  `${finding.file.replace(root, "").replace(/^\//u, "")}:${String(finding.line)}  ${finding.rule}  ${finding.message}`;
