import { z } from "zod";

import type { CategoryContent } from "@/types/content";

import {
  CATEGORIES_DIRECTORY,
  filterPublished,
  listMarkdownFiles,
  optionalStringSchema,
  readMarkdownFile,
  sortByOrderThenName,
} from "./utils";

type CategoryFrontmatter = Omit<CategoryContent, "slug" | "content">;

const categoryFrontmatterSchema: z.ZodType<
  CategoryFrontmatter,
  z.ZodTypeDef,
  unknown
> = z.object({
  name: z.string().trim().min(1),
  description: optionalStringSchema,
  icon: optionalStringSchema,
  color: optionalStringSchema,
  published: z.boolean().default(true),
  sortOrder: z.coerce.number().int().default(0),
});

async function parseCategory(filename: string): Promise<CategoryContent> {
  const { slug, frontmatter, body } = await readMarkdownFile(
    CATEGORIES_DIRECTORY,
    filename,
    categoryFrontmatterSchema,
    "category",
  );

  return {
    slug,
    ...frontmatter,
    content: body,
  };
}

export async function getAllCategories(options?: {
  includeUnpublished?: boolean;
}): Promise<CategoryContent[]> {
  const markdownFiles = await listMarkdownFiles(CATEGORIES_DIRECTORY);
  const categories = await Promise.all(
    markdownFiles.map((filename) => parseCategory(filename)),
  );

  return sortByOrderThenName(
    filterPublished(categories, options?.includeUnpublished),
    (category) => category.name,
  );
}
