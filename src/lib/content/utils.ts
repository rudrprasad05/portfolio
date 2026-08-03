import fs from "node:fs/promises";
import path from "node:path";

import matter from "gray-matter";
import { z } from "zod";

export const CONTENT_DIRECTORY = path.join(process.cwd(), "content");

export const PROJECTS_DIRECTORY = path.join(CONTENT_DIRECTORY, "projects");
export const EXPERIENCE_DIRECTORY = path.join(CONTENT_DIRECTORY, "experience");
export const READS_DIRECTORY = path.join(CONTENT_DIRECTORY, "reads");
export const TECH_STACK_DIRECTORY = path.join(CONTENT_DIRECTORY, "tech-stack");
export const CATEGORIES_DIRECTORY = path.join(CONTENT_DIRECTORY, "categories");
export const SETTINGS_DIRECTORY = path.join(CONTENT_DIRECTORY, "settings");

export function filenameToSlug(filename: string): string {
  return filename.replace(/\.(md|mdx)$/i, "");
}

export function slugToFilename(slug: string): string {
  return `${slug}.md`;
}

export function formatZodError(error: z.ZodError): string {
  return error.issues
    .map((issue) => {
      const field = issue.path.join(".") || "frontmatter";
      return `${field}: ${issue.message}`;
    })
    .join("\n");
}

export function isEnoentError(error: unknown): boolean {
  return error instanceof Error && "code" in error && error.code === "ENOENT";
}

export async function listMarkdownFiles(directory: string): Promise<string[]> {
  try {
    const filenames = await fs.readdir(directory);
    return filenames.filter((filename) => /\.(md|mdx)$/i.test(filename));
  } catch (error) {
    if (isEnoentError(error)) {
      return [];
    }

    throw error;
  }
}

export async function readMarkdownFile<TFrontmatter>(
  directory: string,
  filename: string,
  schema: z.ZodType<TFrontmatter, z.ZodTypeDef, unknown>,
  contentType: string,
): Promise<{ slug: string; frontmatter: TFrontmatter; body: string }> {
  const filepath = path.join(directory, filename);
  const source = await fs.readFile(filepath, "utf8");
  const parsedMatter = matter(source);
  const parsed = schema.safeParse(parsedMatter.data);

  if (!parsed.success) {
    throw new Error(
      [
        `Invalid ${contentType} content: ${filename}`,
        formatZodError(parsed.error),
      ].join("\n"),
    );
  }

  return {
    slug: filenameToSlug(filename),
    frontmatter: parsed.data,
    body: parsedMatter.content.trim(),
  };
}

export async function readJsonFile<TData>(
  filepath: string,
  schema: z.ZodType<TData, z.ZodTypeDef, unknown>,
  contentType: string,
): Promise<TData> {
  try {
    const source = await fs.readFile(filepath, "utf8");
    const parsedJson = JSON.parse(source) as unknown;
    const parsed = schema.safeParse(parsedJson);

    if (!parsed.success) {
      throw new Error(
        [
          `Invalid ${contentType} settings: ${path.relative(CONTENT_DIRECTORY, filepath)}`,
          formatZodError(parsed.error),
        ].join("\n"),
      );
    }

    return parsed.data;
  } catch (error) {
    if (error instanceof SyntaxError) {
      throw new Error(
        `Invalid ${contentType} settings: ${path.relative(
          CONTENT_DIRECTORY,
          filepath,
        )}\nJSON: ${error.message}`,
      );
    }

    throw error;
  }
}

export function filterPublished<T extends { published: boolean }>(
  items: T[],
  includeUnpublished?: boolean,
): T[] {
  return includeUnpublished ? items : items.filter((item) => item.published);
}

export function sortByOrderThenName<T extends { sortOrder: number }>(
  items: T[],
  getName: (item: T) => string,
): T[] {
  return items
    .map((item, index) => ({ item, index }))
    .sort((a, b) => {
      if (a.item.sortOrder !== b.item.sortOrder) {
        return a.item.sortOrder - b.item.sortOrder;
      }

      const nameComparison = getName(a.item).localeCompare(getName(b.item));
      if (nameComparison !== 0) {
        return nameComparison;
      }

      return a.index - b.index;
    })
    .map(({ item }) => item);
}

export const optionalUrlSchema = z.preprocess(
  (value) => (value === "" ? undefined : value),
  z.string().url().optional(),
) as z.ZodEffects<z.ZodOptional<z.ZodString>, string | undefined, unknown>;

export const optionalStringSchema = z.preprocess(
  (value) => (value === "" ? undefined : value),
  z.string().optional(),
) as z.ZodEffects<z.ZodOptional<z.ZodString>, string | undefined, unknown>;
