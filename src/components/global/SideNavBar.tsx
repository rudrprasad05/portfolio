"use client";

import {
  Sidebar,
  SidebarContent,
  SidebarGroup,
  SidebarGroupContent,
  SidebarGroupLabel,
  SidebarHeader,
  SidebarMenu,
  SidebarMenuButton,
  SidebarMenuItem,
} from "@/components/ui/sidebar";
import type { ComponentType } from "react";
import Image from "next/image";

import { getSocialIcon } from "@/components/icons/content-icons";
import { cn } from "@/lib/utils";
import type { ProfileSettings, SocialLink } from "@/types/content";
import clsx from "clsx";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { navigationGroups, visibleSocials } from "@/lib/navigation";

type SidebarItem = {
  title: string;
  Icon: ComponentType<{ className?: string }>;
  slug: string;
};
type SidebarGroupType = {
  groupName: string | null;
  items: SidebarItem[];
};

function createGroups(socials: SocialLink[]): SidebarGroupType[] {
  const groups: SidebarGroupType[] = navigationGroups.map((g) => ({
    groupName: g.groupName,
    items: g.items.map((i) => ({ title: i.title, Icon: i.icon, slug: i.slug })),
  }));

  groups.push({
    groupName: "Socials",
    items: visibleSocials(socials).map((social) => ({
      title: social.label,
      Icon: getSocialIcon(social.icon),
      slug: social.url,
    })),
  });

  return groups;
}

export function SideNavBar({
  profile,
  socials,
}: {
  profile: ProfileSettings;
  socials: SocialLink[];
}) {
  const pathname = usePathname();
  const groups = createGroups(socials);

  return (
    <Sidebar>
      <SidebarHeader className="p-6">
        <div className="flex gap-4 items-center">
          <div className="w-10 h-10">
            <Image
              src={profile.profileImage}
              height={50}
              width={50}
              alt={`${profile.name} image`}
              className="w-full object-cover h-full aspect-square rounded-full"
            />
          </div>
          <div className="flex flex-col">
            <h3 className="bold font-extrabold">{profile.name}</h3>
            <h5>{profile.headline}</h5>
          </div>
        </div>
      </SidebarHeader>
      <SidebarContent className="p-2">
        {groups.map((g) => (
          <SidebarGroup key={g.groupName}>
            {g.groupName && (
              <SidebarGroupLabel className="">{g.groupName}</SidebarGroupLabel>
            )}
            <SidebarGroupContent>
              <SidebarMenu>
                {g.items.map((project) => (
                  <SidebarMenuItem
                    className={clsx(
                      `rounded-md`,
                      pathname == project.slug ? "bg-muted" : "bg-none",
                    )}
                    key={project.title}
                  >
                    <SidebarMenuButton asChild>
                      <Link
                        target={g.groupName == "Socials" ? "_blank" : undefined}
                        className={cn(
                          "text-lg cursor-pointer",
                        )}
                        href={project.slug}
                      >
                        <project.Icon />
                        <span>{project.title}</span>
                      </Link>
                    </SidebarMenuButton>
                  </SidebarMenuItem>
                ))}
              </SidebarMenu>
            </SidebarGroupContent>
          </SidebarGroup>
        ))}
        <SidebarGroup />
      </SidebarContent>
    </Sidebar>
  );
}
