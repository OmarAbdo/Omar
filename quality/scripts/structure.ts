import { Project } from "ts-morph";
import { readExceptions } from "../exceptions.ts";
import { findDataClumps } from "../structure/data-clumps.ts";
import { formatFinding, type Finding } from "../structure/finding.ts";
import { findWideInterfaceUse } from "../structure/interface-usage.ts";
import { findRepeatedSwitches } from "../structure/repeated-switches.ts";

const root = process.cwd().replaceAll("\\", "/");
const project = new Project({
  tsConfigFilePath: "tsconfig.json",
  skipAddingFilesFromTsConfig: true,
});
const files = project.addSourceFilesAtPaths([
  "src/**/*.ts",
  "quality/**/*.ts",
  "!**/*.test.ts",
  "!quality/fixtures/**",
]);
const excepted = readExceptions().structure;

const isExcepted = (finding: Finding): boolean =>
  excepted.some(
    (exception) => exception.rule === finding.rule && finding.file.endsWith(exception.file),
  );

const findings = [
  ...findDataClumps(files),
  ...findRepeatedSwitches(files),
  ...findWideInterfaceUse(files),
].filter((finding) => !isExcepted(finding));

console.log(
  findings.map((finding) => formatFinding(finding, root)).join("\n") || "structure: no findings",
);
process.exit(findings.length > 0 ? 1 : 0);
