import path from "node:path";

import { z } from "zod";

import type {
  ProfileSettings,
  SiteSettings,
  SocialSettings,
} from "@/types/content";

import {
  optionalStringSchema,
  optionalUrlSchema,
  readJsonFile,
  SETTINGS_DIRECTORY,
} from "./utils";

const siteSettingsSchema = z.object({
  siteTitle: z.string().trim().min(1),
  siteDescription: z.string().trim().min(1),
  defaultMetaTitle: z.string().trim().min(1),
  defaultMetaDescription: z.string().trim().min(1),
  siteUrl: optionalUrlSchema,
  copyrightText: optionalStringSchema,
  availableForWork: z.boolean().default(false),
  featuredProjectCount: z.coerce.number().int().positive().optional(),
  featuredReadCount: z.coerce.number().int().positive().optional(),
  homeProjectsTitle: z.string().trim().min(1),
  homeProjectsDescription: z.string().trim().min(1),
  homeExperienceTitle: z.string().trim().min(1),
  homeExperienceDescription: z.string().trim().min(1),
  homeTechStackTitle: z.string().trim().min(1),
  homeTechStackDescription: z.string().trim().min(1),
  projectsPageTitle: z.string().trim().min(1),
  projectsPageDescription: z.string().trim().min(1),
  experiencePageTitle: z.string().trim().min(1),
  experiencePageDescription: z.string().trim().min(1),
  techStackPageTitle: z.string().trim().min(1),
  techStackPageDescription: z.string().trim().min(1),
  readsPageTitle: z.string().trim().min(1),
  readsPageDescription: z.string().trim().min(1),
  devlogPageTitle: z.string().trim().min(1),
  devlogPageDescription: z.string().trim().min(1),
  aboutPageTitle: z.string().trim().min(1),
  aboutPageDescription: z.string().trim().min(1),
  resumePageTitle: z.string().trim().min(1),
  resumePageDescription: z.string().trim().min(1),
});

const profileSettingsSchema = z.object({
  name: z.string().trim().min(1),
  headline: z.string().trim().min(1),
  shortBio: z.string().trim().min(1),
  fullBio: optionalStringSchema,
  location: z.string().trim().min(1),
  email: optionalStringSchema,
  profileImage: z.string().trim().min(1),
  resumeUrl: optionalStringSchema,
  availabilityText: optionalStringSchema,
  heroGreeting: z.string().trim().min(1),
  heroPrefix: z.string().trim().min(1),
  heroHighlight: z.string().trim().min(1),
  heroSuffix: z.string().trim().min(1),
});

const socialSettingsSchema = z.object({
  links: z.array(
    z.object({
      platform: z.string().trim().min(1),
      label: z.string().trim().min(1),
      url: z.string().trim().min(1),
      icon: z.string().trim().min(1),
      sortOrder: z.coerce.number().int().default(0),
      visible: z.boolean().default(true),
    }),
  ),
});

export async function getSiteSettings(): Promise<SiteSettings> {
  return readJsonFile(
    path.join(SETTINGS_DIRECTORY, "site.json"),
    siteSettingsSchema,
    "site",
  );
}

export async function getProfileSettings(): Promise<ProfileSettings> {
  return readJsonFile(
    path.join(SETTINGS_DIRECTORY, "profile.json"),
    profileSettingsSchema,
    "profile",
  );
}

export async function getSocialSettings(): Promise<SocialSettings> {
  const settings = await readJsonFile(
    path.join(SETTINGS_DIRECTORY, "socials.json"),
    socialSettingsSchema,
    "socials",
  );

  return {
    links: settings.links
      .map((link, index) => ({ link, index }))
      .sort((a, b) => {
        if (a.link.sortOrder !== b.link.sortOrder) {
          return a.link.sortOrder - b.link.sortOrder;
        }

        return a.index - b.index;
      })
      .map(({ link }) => link),
  };
}
