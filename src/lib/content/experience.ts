import { z } from "zod";

import type { Experience, ExperienceCardContent } from "@/types/content";

import { getTechnologyReferences } from "./tech-stack";
import {
  EXPERIENCE_DIRECTORY,
  filterPublished,
  listMarkdownFiles,
  optionalStringSchema,
  readMarkdownFile,
  sortByOrderThenName,
} from "./utils";

const durationTypeSchema = z.enum(["YEARS", "MONTHS"]);

type ExperienceFrontmatter = Omit<Experience, "slug" | "content">;

const experienceFrontmatterSchema: z.ZodType<
  ExperienceFrontmatter,
  z.ZodTypeDef,
  unknown
> = z.object({
  role: z.string().trim().min(1),
  organization: z.string().trim().min(1),
  location: z.string().trim().min(1),
  experienceType: optionalStringSchema,
  startDate: z.string().trim().min(1),
  endDate: z.string().trim().min(1),
  current: z.boolean().default(false),
  summary: z.string().trim().min(1),
  technologies: z.array(z.string()).default([]),
  highlights: z.array(z.string()).default([]),
  logo: optionalStringSchema,
  duration: z.coerce.number().default(0),
  durationType: durationTypeSchema.default("MONTHS"),
  sortOrder: z.coerce.number().int().default(0),
  published: z.boolean().default(true),
  featured: z.boolean().default(false),
});

async function parseExperience(filename: string): Promise<Experience> {
  const { slug, frontmatter, body } = await readMarkdownFile(
    EXPERIENCE_DIRECTORY,
    filename,
    experienceFrontmatterSchema,
    "experience",
  );

  return {
    slug,
    ...frontmatter,
    content: body,
  };
}

export async function getAllExperience(options?: {
  includeUnpublished?: boolean;
}): Promise<Experience[]> {
  const markdownFiles = await listMarkdownFiles(EXPERIENCE_DIRECTORY);
  const items = await Promise.all(
    markdownFiles.map((filename) => parseExperience(filename)),
  );

  return sortByOrderThenName(
    filterPublished(items, options?.includeUnpublished),
    (item) => item.role,
  );
}

export async function getExperienceCards(): Promise<ExperienceCardContent[]> {
  const items = await getAllExperience();
  const cards = await Promise.all(
    items.map(async (item) => ({
      role: item.role,
      organization: item.organization,
      location: item.location,
      startDate: item.startDate,
      endDate: item.endDate,
      summary: item.summary,
      duration: item.duration,
      durationType: item.durationType,
      technologies: await getTechnologyReferences(item.technologies),
    })),
  );

  return cards.map((card, index) => ({
    ...card,
    isLast: index === cards.length - 1,
  }));
}
