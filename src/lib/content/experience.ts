import { z } from "zod";
import { isValid, parse } from "date-fns";

import type { Experience, ExperienceCardContent } from "@/types/content";

import { getTechnologyReferences } from "./tech-stack";
import {
  EXPERIENCE_DIRECTORY,
  filterPublished,
  listMarkdownFiles,
  optionalStringSchema,
  readMarkdownFile,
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

function isCurrentExperience(item: Experience): boolean {
  const endDate = item.endDate.trim().toLowerCase();

  return (
    item.current ||
    endDate === "" ||
    endDate === "present" ||
    endDate === "current" ||
    endDate === "now"
  );
}

function parseExperienceDate(value: string): number {
  const trimmed = value.trim();
  const numericDate = /^(\d{4})-(\d{2})(?:-(\d{2}))?$/.exec(trimmed);

  if (numericDate) {
    const [, year, month, day = "1"] = numericDate;
    return Date.UTC(Number(year), Number(month) - 1, Number(day));
  }

  for (const format of ["d MMMM yyyy", "d MMM yyyy"]) {
    const parsed = parse(trimmed, format, new Date(0));

    if (isValid(parsed)) {
      return parsed.getTime();
    }
  }

  const parsed = new Date(trimmed);

  return Number.isNaN(parsed.getTime())
    ? Number.NEGATIVE_INFINITY
    : parsed.getTime();
}

function parseExperienceEndDate(item: Experience): number {
  return isCurrentExperience(item)
    ? Number.POSITIVE_INFINITY
    : parseExperienceDate(item.endDate);
}

function sortByReverseChronology(items: Experience[]): Experience[] {
  return items
    .map((item, index) => ({ item, index }))
    .sort((a, b) => {
      const aIsCurrent = isCurrentExperience(a.item);
      const bIsCurrent = isCurrentExperience(b.item);

      if (aIsCurrent !== bIsCurrent) {
        return aIsCurrent ? -1 : 1;
      }

      const startDateComparison =
        parseExperienceDate(b.item.startDate) -
        parseExperienceDate(a.item.startDate);

      if (startDateComparison !== 0) {
        return startDateComparison;
      }

      const endDateComparison =
        parseExperienceEndDate(b.item) - parseExperienceEndDate(a.item);

      if (endDateComparison !== 0) {
        return endDateComparison;
      }

      return a.index - b.index;
    })
    .map(({ item }) => item);
}

export async function getAllExperience(options?: {
  includeUnpublished?: boolean;
}): Promise<Experience[]> {
  const markdownFiles = await listMarkdownFiles(EXPERIENCE_DIRECTORY);
  const items = await Promise.all(
    markdownFiles.map((filename) => parseExperience(filename)),
  );

  return sortByReverseChronology(
    filterPublished(items, options?.includeUnpublished),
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
