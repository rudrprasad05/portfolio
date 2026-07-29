import path from "node:path";

import { z } from "zod";

import type { Project, ProjectCardContent, ProjectFrontmatter } from "@/types/content";

import { getTechnologyReferences } from "./tech-stack";
import {
  filterPublished,
  listMarkdownFiles,
  optionalStringSchema,
  optionalUrlSchema,
  PROJECTS_DIRECTORY,
  readMarkdownFile,
  slugToFilename,
  sortByOrderThenName,
} from "./utils";

const projectStatusSchema = z.enum([
  "completed",
  "in-development",
  "maintained",
  "archived",
]);

const projectFrontmatterSchema: z.ZodType<
  ProjectFrontmatter,
  z.ZodTypeDef,
  unknown
> = z.object({
  title: z.string().trim().min(1),
  summary: z.string().trim().min(1),

  status: projectStatusSchema.default("completed"),
  featured: z.boolean().default(false),
  published: z.boolean().default(true),
  sortOrder: z.coerce.number().int().default(0),

  startDate: z.string().optional(),
  completionDate: z.string().optional(),

  technologies: z.array(z.string()).default([]),

  coverImage: z.string().optional(),
  githubUrl: optionalUrlSchema,
  liveUrl: optionalUrlSchema,

  category: optionalStringSchema,
  projectType: optionalStringSchema,
  badge: optionalStringSchema,
  highlight: optionalStringSchema,
  icon: optionalStringSchema,
  gallery: z.array(z.string()).default([]),

  createdAt: z.string().optional(),
  updatedAt: z.string().optional(),
});

async function parseProject(filename: string): Promise<Project> {
  const { slug, frontmatter, body } = await readMarkdownFile(
    PROJECTS_DIRECTORY,
    filename,
    projectFrontmatterSchema,
    "project",
  );

  return {
    slug,
    ...frontmatter,
    content: body,
  };
}

export async function getAllProjects(options?: {
  includeUnpublished?: boolean;
}): Promise<Project[]> {
  const markdownFiles = await listMarkdownFiles(PROJECTS_DIRECTORY);
  const projects = await Promise.all(
    markdownFiles.map((filename) => parseProject(filename)),
  );

  return sortByOrderThenName(
    filterPublished(projects, options?.includeUnpublished),
    (project) => project.title,
  );
}

export async function getFeaturedProjects(): Promise<Project[]> {
  const projects = await getAllProjects();

  return projects.filter((project) => project.featured);
}

export async function getProjectBySlug(slug: string): Promise<Project | null> {
  if (!/^[a-z0-9]+(?:-[a-z0-9]+)*$/.test(slug)) {
    return null;
  }

  const filepath = path.join(PROJECTS_DIRECTORY, slugToFilename(slug));

  try {
    const project = await readMarkdownFile(
      PROJECTS_DIRECTORY,
      path.basename(filepath),
      projectFrontmatterSchema,
      "project",
    );

    return {
      slug: project.slug,
      ...project.frontmatter,
      content: project.body,
    };
  } catch (error) {
    if (error instanceof Error && "code" in error && error.code === "ENOENT") {
      return null;
    }

    throw error;
  }
}

export async function getProjectSlugs(): Promise<string[]> {
  const projects = await getAllProjects();

  return projects.map((project) => project.slug);
}

export async function getProjectCards(): Promise<ProjectCardContent[]> {
  const projects = await getAllProjects();

  return Promise.all(
    projects.map(async (project) => ({
      title: project.title,
      summary: project.summary,
      coverImage: project.coverImage,
      githubUrl: project.githubUrl,
      liveUrl: project.liveUrl,
      technologies: await getTechnologyReferences(project.technologies),
    })),
  );
}
