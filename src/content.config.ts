import { defineCollection, z } from "astro:content";
import { glob } from "astro/loaders";

// Blog posts: one Markdown file per live post in ./src/content/blog/<slug>.md.
// Titles, descriptions, publish dates, tags and bodies are carried verbatim
// from the live site (verified against www.brimercon.com 2026-10-22); the
// live bodies keep their em dashes, so qa-content skips the dash rule for
// /blog/ pages only. Two rebuild-only articles in this folder are not on
// the live blog hub and are filtered out of the blog index.
const blog = defineCollection({
  loader: glob({ pattern: "**/*.md", base: "./src/content/blog" }),
  schema: z.object({
    title: z.string(),
    description: z.string(),
    pubDate: z.coerce.date(),
    tags: z.string().array().default([]),
  }),
});

// Job stories: one Markdown file per real Brimer job in ./src/content/jobs/<slug>.md.
// The pipeline is in docs/seo/job-story-pipeline.md. Every story starts as a draft and
// builds only once Milton has approved it (draft: false). Samples (sample: true) never
// build, whatever draft says. No customer names, street addresses or prices, ever.
const jobs = defineCollection({
  loader: glob({ pattern: "**/*.md", base: "./src/content/jobs" }),
  schema: z.object({
    title: z.string().max(70),
    description: z.string().max(160),
    /** Month the work was done. Shown as month and year only. */
    jobDate: z.coerce.date(),
    /** Slug from src/data/services.ts. Checked at build. */
    service: z.string(),
    /** Slug from src/data/towns.ts. Checked at build. */
    town: z.string(),
    /** Optional neighborhood or area inside the town, never a street. */
    neighborhood: z.string().optional(),
    /** The search phrases this story is meant to support. Not rendered. */
    keywords: z.string().array().default([]),
    /** One sentence each, plain words, shown in the summary box. */
    problem: z.string(),
    fix: z.string(),
    /** Photos in public/images/jobs/<slug>/. Alt text describes the frame. */
    photos: z
      .array(z.object({ src: z.string(), alt: z.string(), caption: z.string().optional() }))
      .default([]),
    /** Housecall Pro job number for our own records. Never rendered. */
    hcpJob: z.string().optional(),
    draft: z.boolean().default(true),
    sample: z.boolean().default(false),
  }),
});

export const collections = { blog, jobs };
