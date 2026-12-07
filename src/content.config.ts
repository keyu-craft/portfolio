import { defineCollection } from "astro:content";
import { glob } from "astro/loaders";
import { z } from "astro/zod";

const evidenceItem = z.object({
  id: z.string(),
  label: z.string(),
  value: z.string(),
  interpretation: z.string(),
});

const mediaItem = z.object({
  id: z.string(),
  type: z.enum(["image", "diagram", "video"]),
  src: z.string(),
  alt: z.string(),
  caption: z.string().optional(),
  role: z.enum(["hero", "process", "evidence", "outcome", "supporting"]),
  status: z.enum(["ready", "placeholder", "restricted"]).default("ready"),
});

const caseSection = z.object({
  id: z.string(),
  eyebrow: z.string().optional(),
  title: z.string(),
  summary: z.string(),
  paragraphs: z.array(z.string()).default([]),
  bullets: z.array(z.string()).default([]),
  features: z
    .array(
      z.object({
        label: z.string(),
        body: z.string(),
      }),
    )
    .default([]),
  table: z
    .object({
      headers: z.array(z.string()),
      rows: z.array(z.array(z.string())),
      caption: z.string().optional(),
    })
    .optional(),
  evidence: z.array(z.string()).default([]),
  media: z.array(z.string()).default([]),
  mediaLayout: z.enum(["stack", "pair", "two-over-one", "one-over-two"]).optional(),
});

const projectSchema = z
  .object({
    order: z.number().int().positive(),
    featured: z.boolean().default(true),
    status: z.enum(["draft", "ready", "published"]).default("draft"),
    accent: z.enum(["blue", "green", "orange", "violet"]),

    title: z.string(),
    subtitle: z.string(),
    eyebrow: z.string(),
    summary: z.string(),
    teaser: z.string().optional(),
    capabilities: z.array(z.string()).min(1),

    period: z.string(),
    context: z.string(),
    team: z.string(),
    role: z.string(),
    contribution: z.array(z.string()).min(1),
    methods: z.array(z.string()).default([]),
    tools: z.array(z.string()).default([]),

    challenge: z.string(),
    approach: z.string(),
    outcome: z.string(),
    narrative: z.object({
      hidden: z.string(),
      madeVisible: z.string(),
      decision: z.string(),
    }),

    evidence: z.array(evidenceItem).default([]),
    sections: z.array(caseSection).default([]),
    media: z.array(mediaItem).default([]),
    limitations: z.array(z.string()).default([]),
    nextSteps: z.array(z.string()).default([]),

    links: z
      .object({
        demo: z.string().url().optional(),
        repository: z.string().url().optional(),
      })
      .default({}),
    publication: z.object({
      visibility: z.enum(["public", "anonymised", "private"]),
      permission: z.enum(["confirmed", "pending", "not-required"]),
      notes: z.array(z.string()).default([]),
    }),
    seo: z.object({
      title: z.string(),
      description: z.string(),
    }),
  })
  .superRefine((project, context) => {
    const evidenceIds = new Set(project.evidence.map(({ id }) => id));
    const mediaIds = new Set(project.media.map(({ id }) => id));

    project.sections.forEach((section, sectionIndex) => {
      section.evidence.forEach((id, referenceIndex) => {
        if (!evidenceIds.has(id)) {
          context.addIssue({
            code: "custom",
            message: `Unknown evidence reference: ${id}`,
            path: ["sections", sectionIndex, "evidence", referenceIndex],
          });
        }
      });

      section.media.forEach((id, referenceIndex) => {
        if (!mediaIds.has(id)) {
          context.addIssue({
            code: "custom",
            message: `Unknown media reference: ${id}`,
            path: ["sections", sectionIndex, "media", referenceIndex],
          });
        }
      });
    });
  });

const projects = defineCollection({
  loader: glob({ base: "./src/content/projects", pattern: "**/*.{yaml,yml}" }),
  schema: projectSchema,
});

export const collections = { projects };
