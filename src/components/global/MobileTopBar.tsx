"use client";

import { ChevronLeft } from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";

import { getPageTitle } from "@/lib/navigation";
import type { ProfileSettings } from "@/types/content";

export function MobileTopBar({ profile }: { profile: ProfileSettings }) {
  const pathname = usePathname();
  const isReadDetail = /^\/reads\/[^/]+/.test(pathname);
  const title = isReadDetail ? "Reads" : (getPageTitle(pathname) ?? profile.name);

  return (
    <header className="sticky top-0 z-30 border-b bg-background/80 pt-[env(safe-area-inset-top)] backdrop-blur md:hidden">
      <div className="flex h-12 items-center gap-3 px-4">
        {isReadDetail ? (
          <Link
            href="/reads"
            aria-label="Back to Reads"
            className="-ml-2 flex h-11 w-11 items-center justify-center rounded-full outline-none focus-visible:ring-2 focus-visible:ring-ring active:bg-muted"
          >
            <ChevronLeft className="h-6 w-6" />
          </Link>
        ) : (
          <Link
            href="/"
            aria-label={`${profile.name} – home`}
            className="rounded-full outline-none focus-visible:ring-2 focus-visible:ring-ring"
          >
            <Image
              src={profile.profileImage}
              width={32}
              height={32}
              alt=""
              className="h-8 w-8 rounded-full object-cover"
            />
          </Link>
        )}
        <span className="truncate text-lg font-semibold">{title}</span>
      </div>
    </header>
  );
}
