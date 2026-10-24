import { glob } from "astro/loaders";
import { z } from "astro/zod";
import { defineCollection } from "astro:content";

/** Articles. The limits keep every title and description inside what search results show. */
const writing = defineCollection({
  loader: glob({ pattern: "*.md", base: "./src/content/writing" }),
  schema: z.object({
    title: z.string().max(60),
    description: z.string().min(70).max(160),
    published: z.coerce.date(),
    topic: z.enum(["distributed-systems", "databases", "ai"]),
    series: z.object({ name: z.string(), part: z.number().int().positive() }).optional(),
  }),
});

/** Case studies. The file name is the project id from src/content/projects.ts. */
const caseStudies = defineCollection({
  loader: glob({ pattern: "*.md", base: "./src/content/case-studies" }),
  schema: z.object({
    description: z.string().min(70).max(160),
    role: z.string(),
    status: z.string(),
    year: z.number().int(),
  }),
});

export const collections = { writing, caseStudies };
