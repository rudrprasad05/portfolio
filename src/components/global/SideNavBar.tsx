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
import { Book, Briefcase, Compass, Folder, Layers } from "lucide-react";
import Image from "next/image";

import { getSocialIcon } from "@/components/icons/content-icons";
import { cn } from "@/lib/utils";
import type { ProfileSettings, SocialLink } from "@/types/content";
import clsx from "clsx";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { ReactNode } from "react";

type GroupItemType = {
  title: string;
  icon: ReactNode;
  slug: string;
  disabled?: boolean;
};
type GroupType = {
  groupName: string | null;
  items: GroupItemType[];
};

const navigationGroups: GroupType[] = [
  {
    groupName: null,
    items: [
      {
        title: "Explore",
        icon: <Compass />,
        slug: "/",
      },
      {
        title: "Experience",
        icon: <Briefcase />,
        slug: "/experience",
      },
      {
        title: "Projects",
        icon: <Folder />,
        slug: "/projects",
      },
      //   {
      //     title: "Resume",
      //     icon: <FileText />,
      //     slug: "/resume",
      //   },
      //   {
      //     title: "About",
      //     icon: <Info />,
      //     slug: "/about",
      //   },
    ],
  },
  {
    groupName: "Resources",
    items: [
      //   {
      //     title: "Devlog",
      //     icon: <Code />,
      //     slug: "/devlog",
      //   },
      {
        title: "Reads",
        icon: <Book />,
        slug: "/reads",
        disabled: true,
      },
      {
        title: "Tech Stack",
        icon: <Layers />,
        slug: "/techstack",
      },
    ],
  },
  {
    groupName: "Socials",
    items: [],
  },
];

function createGroups(socials: SocialLink[]): GroupType[] {
  return navigationGroups.map((group) => {
    if (group.groupName !== "Socials") {
      return group;
    }

    return {
      ...group,
      items: socials
        .filter((social) => social.visible)
        .map((social) => {
          const Icon = getSocialIcon(social.icon);

          return {
            title: social.label,
            icon: <Icon />,
            slug: social.url,
          };
        }),
    };
  });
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
        {groups.map((g: GroupType) => (
          <SidebarGroup key={g.groupName}>
            {g.groupName && (
              <SidebarGroupLabel className="">{g.groupName}</SidebarGroupLabel>
            )}
            <SidebarGroupContent>
              <SidebarMenu>
                {g.items.map((project: GroupItemType) => (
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
                          "text-lg",
                          project.disabled
                            ? "cursor-not-allowed"
                            : "cursor-pointer",
                        )}
                        href={project.disabled ? "#" : project.slug}
                      >
                        {project.icon}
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
