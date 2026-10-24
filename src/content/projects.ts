import type { SoftwareIdentity } from "../lib/seo/software-json-ld.ts";
import { parseAbsoluteUrl } from "../lib/url/absolute-url.ts";

export const PROJECT_IDS = ["crystal", "loom", "doctrine", "luqman"] as const;

export type ProjectId = (typeof PROJECT_IDS)[number];

export const isProjectId = (candidate: string): candidate is ProjectId =>
  PROJECT_IDS.some((id) => id === candidate);

interface ProjectFacts extends SoftwareIdentity {
  readonly stack: string;
}

export const PROJECT_FACTS: Readonly<Record<ProjectId, ProjectFacts>> = {
  crystal: {
    name: "Crystal",
    language: "Go",
    stack: "Go",
    repoUrl: parseAbsoluteUrl("https://github.com/OmarAbdo/Crystal"),
  },
  loom: {
    name: "Loom",
    language: "TypeScript",
    stack: "TypeScript · Kafka",
    repoUrl: parseAbsoluteUrl("https://github.com/OmarAbdo/Loom"),
  },
  doctrine: {
    name: "Doctrine",
    language: "Python",
    stack: "Python",
    repoUrl: parseAbsoluteUrl("https://github.com/OmarAbdo/doctrine"),
  },
  luqman: {
    name: "Luqman",
    language: "Python",
    stack: "Python · pandas",
    repoUrl: parseAbsoluteUrl("https://github.com/OmarAbdo/Luqman"),
  },
};
