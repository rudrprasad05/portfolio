import { z } from "zod";

import type { TechStackItem, TechnologyReference } from "@/types/content";

import {
  filterPublished,
  listMarkdownFiles,
  optionalStringSchema,
  optionalUrlSchema,
  readMarkdownFile,
  sortByOrderThenName,
  TECH_STACK_DIRECTORY,
} from "./utils";

type TechStackFrontmatter = Omit<TechStackItem, "slug" | "content">;

const techStackFrontmatterSchema: z.ZodType<
  TechStackFrontmatter,
  z.ZodTypeDef,
  unknown
> = z.object({
  name: z.string().trim().min(1),
  category: z.string().trim().min(1),
  icon: z.string().trim().min(1).default("fallback"),
  description: z.string().trim().min(1),
  websiteUrl: optionalUrlSchema,
  yearsUsed: z.coerce.number().optional(),
  level: optionalStringSchema,
  color: optionalStringSchema,
  featured: z.boolean().default(false),
  published: z.boolean().default(true),
  sortOrder: z.coerce.number().int().default(0),
});

async function parseTechStackItem(filename: string): Promise<TechStackItem> {
  const { slug, frontmatter, body } = await readMarkdownFile(
    TECH_STACK_DIRECTORY,
    filename,
    techStackFrontmatterSchema,
    "tech stack",
  );

  return {
    slug,
    ...frontmatter,
    content: body,
  };
}

export async function getAllTechStackItems(options?: {
  includeUnpublished?: boolean;
}): Promise<TechStackItem[]> {
  const markdownFiles = await listMarkdownFiles(TECH_STACK_DIRECTORY);
  const items = await Promise.all(
    markdownFiles.map((filename) => parseTechStackItem(filename)),
  );

  return sortByOrderThenName(
    filterPublished(items, options?.includeUnpublished),
    (item) => item.name,
  );
}

export async function getFeaturedTechStackItems(): Promise<TechStackItem[]> {
  const items = await getAllTechStackItems();

  return items.filter((item) => item.featured);
}

export async function getTechnologyReferences(
  names: string[],
): Promise<TechnologyReference[]> {
  const items = await getAllTechStackItems({ includeUnpublished: true });
  const byName = new Map(
    items.map((item) => [item.name.toLocaleLowerCase(), item]),
  );
  const bySlug = new Map(items.map((item) => [item.slug, item]));

  return names.map((name) => {
    const item =
      byName.get(name.toLocaleLowerCase()) ||
      bySlug.get(name.toLocaleLowerCase());

    return {
      name: item?.name || name,
      icon: item?.icon || "fallback",
    };
  });
}
