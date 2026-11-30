import { Project, type SourceFile } from "ts-morph";

export const createSourceFiles = (
  sources: Readonly<Record<string, string>>,
): readonly SourceFile[] => {
  const project = new Project({ useInMemoryFileSystem: true, compilerOptions: { strict: true } });
  return Object.entries(sources).map(([path, text]) => project.createSourceFile(path, text));
};
