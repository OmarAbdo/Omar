import { parseAbsoluteUrl, type AbsoluteUrl } from "../lib/url/absolute-url.ts";

export const PROJECT_IDS = ["crystal", "loom", "doctrine", "luqman"] as const;

export type ProjectId = (typeof PROJECT_IDS)[number];

interface ProjectFacts {
  readonly name: string;
  readonly stack: string;
  readonly repoUrl: AbsoluteUrl;
}

export const PROJECT_FACTS: Readonly<Record<ProjectId, ProjectFacts>> = {
  crystal: {
    name: "Crystal",
    stack: "Go",
    repoUrl: parseAbsoluteUrl("https://github.com/OmarAbdo/Crystal"),
  },
  loom: {
    name: "Loom",
    stack: "TypeScript · Kafka",
    repoUrl: parseAbsoluteUrl("https://github.com/OmarAbdo/Loom"),
  },
  doctrine: {
    name: "Doctrine",
    stack: "Python",
    repoUrl: parseAbsoluteUrl("https://github.com/OmarAbdo/doctrine"),
  },
  luqman: {
    name: "Luqman",
    stack: "Python",
    repoUrl: parseAbsoluteUrl("https://github.com/OmarAbdo/Luqman"),
  },
};
