import { readFileSync } from "node:fs";
import { Project, SyntaxKind } from "ts-morph";
import { extractProse, lintVoice } from "../voice/lint-voice.ts";

/** Omar's English voice: every Markdown text under src/content and the English site copy. */
const project = new Project({
  tsConfigFilePath: "tsconfig.json",
  skipAddingFilesFromTsConfig: true,
});
const englishCopy = project.addSourceFileAtPath("src/content/copy/en.ts");
const markdownFiles = project
  .getFileSystem()
  .globSync(["src/content/**/*.md"])
  .map((path) => path.replaceAll("\\", "/"));

const texts = [
  ...markdownFiles.map((path) => ({
    source: path,
    prose: extractProse(readFileSync(path, "utf8")),
  })),
  {
    source: "src/content/copy/en.ts",
    prose: englishCopy
      .getDescendantsOfKind(SyntaxKind.StringLiteral)
      .map((literal) => literal.getLiteralText())
      .join("\n"),
  },
];

const findings = texts.flatMap(({ source, prose }) =>
  lintVoice(prose).map((problem) => `${source}  ${problem.rule}  "…${problem.excerpt}…"`),
);

console.log(findings.join("\n") || `voice: ${String(texts.length)} texts clean`);
process.exit(findings.length > 0 ? 1 : 0);
