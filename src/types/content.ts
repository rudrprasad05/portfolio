export type ProjectStatus =
  | "completed"
  | "in-development"
  | "maintained"
  | "archived";

export type DurationType = "YEARS" | "MONTHS";

export interface Project {
  slug: string;
  title: string;
  summary: string;
  content: string;

  status: ProjectStatus;
  featured: boolean;
  published: boolean;
  sortOrder: number;

  startDate?: string;
  completionDate?: string;

  technologies: string[];

  coverImage?: string;
  githubUrl?: string;
  liveUrl?: string;

  category?: string;
  projectType?: string;
  badge?: string;
  highlight?: string;
  icon?: string;
  gallery: string[];

  createdAt?: string;
  updatedAt?: string;
}

export interface ProjectFrontmatter {
  title: string;
  summary: string;

  status: ProjectStatus;
  featured: boolean;
  published: boolean;
  sortOrder: number;

  startDate?: string;
  completionDate?: string;

  technologies: string[];

  coverImage?: string;
  githubUrl?: string;
  liveUrl?: string;

  category?: string;
  projectType?: string;
  badge?: string;
  highlight?: string;
  icon?: string;
  gallery: string[];

  createdAt?: string;
  updatedAt?: string;
}

export interface Experience {
  slug: string;
  role: string;
  organization: string;
  location: string;
  experienceType?: string;
  startDate: string;
  endDate: string;
  current: boolean;
  summary: string;
  content: string;
  technologies: string[];
  highlights: string[];
  logo?: string;
  duration: number;
  durationType: DurationType;
  sortOrder: number;
  published: boolean;
  featured: boolean;
}

export interface Read {
  slug: string;
  title: string;
  excerpt: string;
  content: string;
  published: boolean;
  featured: boolean;
  sortOrder: number;
  publishedAt?: string;
  updatedAt?: string;
  category?: string;
  tags: string[];
  coverImage?: string;
  externalUrl?: string;
  readingTime?: number;
  author?: string;
}

export interface TechStackItem {
  slug: string;
  name: string;
  category: string;
  icon: string;
  description: string;
  content: string;
  websiteUrl?: string;
  yearsUsed?: number;
  level?: string;
  color?: string;
  featured: boolean;
  published: boolean;
  sortOrder: number;
}

export interface TechnologyReference {
  name: string;
  icon: string;
}

export interface CategoryContent {
  slug: string;
  name: string;
  description?: string;
  icon?: string;
  color?: string;
  published: boolean;
  sortOrder: number;
  content: string;
}

export interface SiteSettings {
  siteTitle: string;
  siteDescription: string;
  defaultMetaTitle: string;
  defaultMetaDescription: string;
  siteUrl?: string;
  copyrightText?: string;
  availableForWork: boolean;
  featuredProjectCount?: number;
  featuredReadCount?: number;
  homeProjectsTitle: string;
  homeProjectsDescription: string;
  homeExperienceTitle: string;
  homeExperienceDescription: string;
  homeTechStackTitle: string;
  homeTechStackDescription: string;
  projectsPageTitle: string;
  projectsPageDescription: string;
  experiencePageTitle: string;
  experiencePageDescription: string;
  techStackPageTitle: string;
  techStackPageDescription: string;
  readsPageTitle: string;
  readsPageDescription: string;
  devlogPageTitle: string;
  devlogPageDescription: string;
  aboutPageTitle: string;
  aboutPageDescription: string;
  resumePageTitle: string;
  resumePageDescription: string;
}

export interface ProfileSettings {
  name: string;
  headline: string;
  shortBio: string;
  fullBio?: string;
  location: string;
  email?: string;
  profileImage: string;
  resumeUrl?: string;
  availabilityText?: string;
  heroGreeting: string;
  heroPrefix: string;
  heroHighlight: string;
  heroSuffix: string;
}

export interface SocialLink {
  platform: string;
  label: string;
  url: string;
  icon: string;
  sortOrder: number;
  visible: boolean;
}

export interface SocialSettings {
  links: SocialLink[];
}

export interface ProjectCardContent {
  title: string;
  summary: string;
  coverImage?: string;
  githubUrl?: string;
  liveUrl?: string;
  technologies: TechnologyReference[];
}

export interface ExperienceCardContent {
  role: string;
  organization: string;
  location: string;
  startDate: string;
  endDate: string;
  summary: string;
  duration: number;
  durationType: DurationType;
  technologies: TechnologyReference[];
  isLast?: boolean;
}
