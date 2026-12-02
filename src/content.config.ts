import { defineCollection } from "astro:content";
import { glob } from "astro/loaders";
import { z } from "astro/zod";

const caseStudies = defineCollection({
  loader: glob({ pattern: "**/*.md", base: "./src/data/case-studies" }),
  schema: z.object({
    title: z.string(),
    subtitle: z.string().optional(),
    note: z.string().optional(),
    img: z.string().optional(),
    href: z.string(),
    order: z.number().int(),
    cta: z
      .object({ text: z.string(), label: z.string(), href: z.string() })
      .optional(),
  }),
});

export const collections = { caseStudies };
