import { compareText } from "../compare-text.ts";
import { countBy } from "../rules/ast.ts";

const MIN_SHARED_COMMITS = 5;
const MIN_SHARED_SHARE = 0.6;
const MAX_LOGIC_MODULES_PER_CHANGE = 3;

/** Behaviour lives under src/; copy and data under src/content change with their views by design. */
const isAnalysed = (file: string): boolean =>
  file.startsWith("src/") && !file.startsWith("src/content/") && !file.endsWith(".test.ts");

export const readModule = (file: string): string => file.split("/").slice(0, 3).join("/");

export interface CoupledPair {
  readonly files: readonly [string, string];
  readonly shared: number;
  readonly share: number;
}

const toPairKey = (left: string, right: string): string =>
  [left, right].toSorted(compareText).join("\n");

const listPairs = (files: readonly string[]): readonly string[] =>
  files.flatMap((left, index) => files.slice(index + 1).map((right) => toPairKey(left, right)));

const toCoupledPair = (
  key: string,
  shared: number,
  commitsPerFile: ReadonlyMap<string, number>,
): CoupledPair => {
  const [left = "", right = ""] = key.split("\n");
  const fewest = Math.min(commitsPerFile.get(left) ?? 0, commitsPerFile.get(right) ?? 0);
  return { files: [left, right], shared, share: shared / Math.max(fewest, 1) };
};

/** Files in different modules that keep changing together: the Shotgun Surgery signal. */
export const findCoupledPairs = (
  commits: readonly (readonly string[])[],
): readonly CoupledPair[] => {
  const analysed = commits.map((files) => [...new Set(files.filter(isAnalysed))]);
  const commitsPerFile = countBy(analysed.flat(), (file) => file);
  const pairCounts = countBy(analysed.flatMap(listPairs), (pair) => pair);
  return [...pairCounts.entries()]
    .map(([key, shared]) => toCoupledPair(key, shared, commitsPerFile))
    .filter((pair) => readModule(pair.files[0]) !== readModule(pair.files[1]))
    .filter((pair) => pair.shared >= MIN_SHARED_COMMITS && pair.share >= MIN_SHARED_SHARE);
};

/** Logic modules one change touches: more than a few means one idea is smeared across the code. */
export const listTouchedLogicModules = (changedFiles: readonly string[]): readonly string[] => [
  ...new Set(
    changedFiles.filter((file) => file.startsWith("src/lib/") && isAnalysed(file)).map(readModule),
  ),
];

export const isScatteredChange = (changedFiles: readonly string[]): boolean =>
  listTouchedLogicModules(changedFiles).length > MAX_LOGIC_MODULES_PER_CHANGE;
