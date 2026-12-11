import { Book, Briefcase, Compass, Folder, Layers } from "lucide-react";
import type { LucideIcon } from "lucide-react";

import type { SocialLink } from "@/types/content";

export type NavItem = {
  title: string;
  icon: LucideIcon;
  slug: string;
  /** Where this item lives in the mobile bottom bar. */
  mobile: "tab" | "more";
};

export type NavGroup = {
  groupName: string | null;
  items: NavItem[];
};

/** Single source of truth for the sidebar (desktop) and bottom bar (mobile). */
export const navigationGroups: NavGroup[] = [
  {
    groupName: null,
    items: [
      { title: "Explore", icon: Compass, slug: "/", mobile: "tab" },
      { title: "Experience", icon: Briefcase, slug: "/experience", mobile: "tab" },
      { title: "Projects", icon: Folder, slug: "/projects", mobile: "tab" },
    ],
  },
  {
    groupName: "Resources",
    items: [
      { title: "Reads", icon: Book, slug: "/reads", mobile: "tab" },
      { title: "Tech Stack", icon: Layers, slug: "/techstack", mobile: "more" },
    ],
  },
];

const allItems = navigationGroups.flatMap((g) => g.items);

export const tabItems = allItems.filter((i) => i.mobile === "tab");
export const moreItems = allItems.filter((i) => i.mobile === "more");

export function visibleSocials(socials: SocialLink[]) {
  return socials.filter((s) => s.visible);
}

/** Exact match for "/", prefix match (incl. nested routes) for everything else. */
export function isActivePath(pathname: string, slug: string): boolean {
  if (slug === "/") return pathname === "/";
  return pathname === slug || pathname.startsWith(`${slug}/`);
}

export function getPageTitle(pathname: string): string | null {
  const match = allItems.find((i) => isActivePath(pathname, i.slug));
  if (match) return match.title;

  const segment = pathname.split("/").filter(Boolean)[0];
  if (!segment) return null;
  return segment.charAt(0).toUpperCase() + segment.slice(1);
}
