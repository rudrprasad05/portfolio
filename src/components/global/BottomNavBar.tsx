"use client";

import { MoreHorizontal, type LucideIcon } from "lucide-react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useRef, useState } from "react";

import ThemeSwitcherOneClick from "@/app/theme/ThemeSwitcherOneClick";
import {
  Drawer,
  DrawerClose,
  DrawerContent,
  DrawerDescription,
  DrawerTitle,
  DrawerTrigger,
} from "@/components/ui/drawer";
import { getSocialIcon } from "@/components/icons/content-icons";
import {
  isActivePath,
  moreItems,
  tabItems,
  visibleSocials,
} from "@/lib/navigation";
import { cn } from "@/lib/utils";
import type { SocialLink } from "@/types/content";

const tabClass =
  "group flex min-h-[44px] min-w-[44px] flex-1 flex-col items-center justify-center gap-0.5 rounded-lg py-1.5 text-[11px] font-medium leading-none outline-none transition-colors duration-200 motion-reduce:transition-none focus-visible:ring-2 focus-visible:ring-ring active:scale-95";

function TabVisual({
  icon: Icon,
  label,
  active,
}: {
  icon: LucideIcon;
  label: string;
  active: boolean;
}) {
  return (
    <>
      <span
        className={cn(
          "flex h-7 w-12 items-center justify-center rounded-full transition-colors duration-200 motion-reduce:transition-none",
          active ? "bg-primary/15" : "bg-transparent",
        )}
      >
        <Icon className="h-5 w-5" strokeWidth={active ? 2.5 : 1.75} />
      </span>
      <span>{label}</span>
    </>
  );
}

export function BottomNavBar({ socials }: { socials: SocialLink[] }) {
  const pathname = usePathname();
  const [moreOpen, setMoreOpen] = useState(false);
  const [hidden, setHidden] = useState(false);
  const lastY = useRef(0);
  const ticking = useRef(false);

  // Hide on scroll down, show on scroll up (rAF-throttled, passive).
  useEffect(() => {
    lastY.current = window.scrollY;
    const onScroll = () => {
      if (ticking.current) return;
      ticking.current = true;
      requestAnimationFrame(() => {
        const y = window.scrollY;
        const delta = y - lastY.current;
        if (y < 32 || delta < -6) setHidden(false);
        else if (delta > 6) setHidden(true);
        lastY.current = y;
        ticking.current = false;
      });
    };
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    setHidden(false);
  }, [pathname]);

  const moreActive = moreItems.some((i) => isActivePath(pathname, i.slug));
  const links = visibleSocials(socials);

  return (
    <nav
      aria-label="Primary"
      className={cn(
        "fixed inset-x-0 bottom-0 z-40 border-t bg-background/80 pb-[env(safe-area-inset-bottom)] backdrop-blur transition-transform duration-200 motion-reduce:transition-none md:hidden",
        hidden && !moreOpen && "translate-y-full",
      )}
    >
      <ul className="mx-auto flex h-16 max-w-md items-stretch px-2">
        {tabItems.map((item) => {
          const active = isActivePath(pathname, item.slug);
          return (
            <li key={item.slug} className="flex flex-1">
              <Link
                href={item.slug}
                aria-current={active ? "page" : undefined}
                className={cn(
                  tabClass,
                  active ? "text-primary" : "text-muted-foreground",
                )}
              >
                <TabVisual icon={item.icon} label={item.title} active={active} />
              </Link>
            </li>
          );
        })}
        <li className="flex flex-1">
          <Drawer
            open={moreOpen}
            onOpenChange={setMoreOpen}
            shouldScaleBackground={false}
          >
            <DrawerTrigger asChild>
              <button
                type="button"
                aria-haspopup="dialog"
                className={cn(
                  tabClass,
                  moreActive || moreOpen
                    ? "text-primary"
                    : "text-muted-foreground",
                )}
              >
                <TabVisual
                  icon={MoreHorizontal}
                  label="More"
                  active={moreActive || moreOpen}
                />
              </button>
            </DrawerTrigger>
            <DrawerContent className="pb-[env(safe-area-inset-bottom)]">
              <DrawerTitle className="px-4 pt-4 text-center">More</DrawerTitle>
              <DrawerDescription className="sr-only">
                Additional pages, social links and theme settings
              </DrawerDescription>
              <div className="flex flex-col gap-1 p-4">
                {moreItems.map((item) => (
                  <DrawerClose asChild key={item.slug}>
                    <Link
                      href={item.slug}
                      aria-current={
                        isActivePath(pathname, item.slug) ? "page" : undefined
                      }
                      className={cn(
                        "flex min-h-11 items-center gap-3 rounded-md px-3 text-base outline-none focus-visible:ring-2 focus-visible:ring-ring active:bg-muted",
                        isActivePath(pathname, item.slug) && "bg-muted",
                      )}
                    >
                      <item.icon className="h-5 w-5" />
                      {item.title}
                    </Link>
                  </DrawerClose>
                ))}

                {links.length > 0 && (
                  <>
                    <p className="mt-3 px-3 text-xs text-muted-foreground">
                      Socials
                    </p>
                    {links.map((social) => {
                      const Icon = getSocialIcon(social.icon);
                      return (
                        <DrawerClose asChild key={social.url}>
                          <Link
                            href={social.url}
                            target="_blank"
                            rel="noreferrer noopener"
                            className="flex min-h-11 items-center gap-3 rounded-md px-3 text-base outline-none focus-visible:ring-2 focus-visible:ring-ring active:bg-muted"
                          >
                            <Icon className="h-5 w-5" />
                            {social.label}
                          </Link>
                        </DrawerClose>
                      );
                    })}
                  </>
                )}

                <p className="mt-3 px-3 text-xs text-muted-foreground">
                  Appearance
                </p>
                <ThemeSwitcherOneClick seeName inline />
              </div>
            </DrawerContent>
          </Drawer>
        </li>
      </ul>
    </nav>
  );
}
