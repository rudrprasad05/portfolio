import "./globals.css";
import "./font.css";

import type { Viewport } from "next";

import AppShell from "@/components/global/AppShell";
import {
  getProfileSettings,
  getSiteSettings,
  getSocialSettings,
} from "@/lib/content/settings";

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  viewportFit: "cover",
  themeColor: [
    { media: "(prefers-color-scheme: light)", color: "#ffffff" },
    { media: "(prefers-color-scheme: dark)", color: "#09090b" },
  ],
};

export async function generateMetadata() {
  const site = await getSiteSettings();

  return {
    title: site.defaultMetaTitle,
    description: site.defaultMetaDescription,
  };
}

export default async function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  const [site, profile, socials] = await Promise.all([
    getSiteSettings(),
    getProfileSettings(),
    getSocialSettings(),
  ]);

  return (
    <html lang="en" className="dark">
      <AppShell site={site} profile={profile} socials={socials}>
        {children}
      </AppShell>
    </html>
  );
}
