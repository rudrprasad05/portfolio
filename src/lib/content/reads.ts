import path from "node:path";

import { z } from "zod";

import type { Read, ReadCardContent } from "@/types/content";

import {
  filterPublished,
  isEnoentError,
  listMarkdownFiles,
  optionalStringSchema,
  optionalUrlSchema,
  readMarkdownFile,
  READS_DIRECTORY,
  slugToFilename,
  sortByOrderThenName,
} from "./utils";

type ReadFrontmatter = Omit<Read, "slug" | "content">;

const readFrontmatterSchema: z.ZodType<ReadFrontmatter, z.ZodTypeDef, unknown> =
  z.object({
    title: z.string().trim().min(1),
    excerpt: z.string().trim().min(1),
    published: z.boolean().default(true),
    featured: z.boolean().default(false),
    sortOrder: z.coerce.number().int().default(0),
    publishedAt: optionalStringSchema,

    category: optionalStringSchema,
    tags: z.array(z.string()).default([]),
    coverImage: optionalStringSchema,
    externalUrl: optionalUrlSchema,
    readingTime: z.coerce.number().int().positive().optional(),
    author: optionalStringSchema,
  });

async function parseRead(filename: string): Promise<Read> {
  const { slug, frontmatter, body } = await readMarkdownFile(
    READS_DIRECTORY,
    filename,
    readFrontmatterSchema,
    "read",
  );

  return {
    slug,
    ...frontmatter,
    content: body,
  };
}

export async function getAllReads(options?: {
  includeUnpublished?: boolean;
}): Promise<Read[]> {
  const markdownFiles = await listMarkdownFiles(READS_DIRECTORY);
  const reads = await Promise.all(
    markdownFiles.map((filename) => parseRead(filename)),
  );

  return sortByOrderThenName(
    filterPublished(reads, options?.includeUnpublished),
    (read) => read.title,
  );
}

export async function getFeaturedReads(): Promise<Read[]> {
  const reads = await getAllReads();

  return reads.filter((read) => read.featured);
}

export async function getReadBySlug(slug: string): Promise<Read | null> {
  if (!/^[a-z0-9]+(?:-[a-z0-9]+)*$/.test(slug)) {
    return null;
  }

  const filepath = path.join(READS_DIRECTORY, slugToFilename(slug));

  try {
    const read = await parseRead(path.basename(filepath));

    return read.published ? read : null;
  } catch (error) {
    if (isEnoentError(error)) {
      return null;
    }

    throw error;
  }
}

export async function getReadSlugs(): Promise<string[]> {
  const reads = await getAllReads();

  return reads.map((read) => read.slug);
}

export async function getReadCards(): Promise<ReadCardContent[]> {
  const reads = await getAllReads();

  return reads.map(({ content, ...read }) => read);
}
