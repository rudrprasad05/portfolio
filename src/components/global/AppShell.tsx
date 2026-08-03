"use client";

import { SidebarProvider, SidebarTrigger } from "@/components/ui/sidebar";
import { Toaster } from "@/components/ui/sonner";
import type {
  ProfileSettings,
  SiteSettings,
  SocialSettings,
} from "@/types/content";
import { ThemeProvider } from "next-themes";
import { Suspense } from "react";
import { Loader2 } from "lucide-react";

import LayoutContainer from "./LayoutContainer";
import { SideNavBar } from "./SideNavBar";
import ThemeSwitcherOneClick from "@/app/theme/ThemeSwitcherOneClick";

export default function AppShell({
  children,
  profile,
  socials,
}: {
  children: React.ReactNode;
  site: SiteSettings;
  profile: ProfileSettings;
  socials: SocialSettings;
}) {
  return (
    <ThemeProvider attribute="class" defaultTheme="dark" enableSystem>
      <body className={`flex items-center`}>
        <Suspense
          fallback={
            <LayoutContainer>
              <div className="flex flex-col gap-2 grow my-auto justify-center items-center">
                <Loader2 className=" animate-spin w-16 h-16 stroke-1" />
                <h1>Loading</h1>
              </div>
            </LayoutContainer>
          }
        >
          <SidebarProvider className="">
            <SideNavBar profile={profile} socials={socials.links} />
            <Toaster />
            <LayoutContainer>
              <SidebarTrigger />
              {/* <Analytics /> */}
              <ThemeSwitcherOneClick seeName={false} />
              {children}
            </LayoutContainer>
          </SidebarProvider>
        </Suspense>
      </body>
    </ThemeProvider>
  );
}
