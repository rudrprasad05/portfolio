import "./globals.css";
import "./font.css";

import AppShell from "@/components/global/AppShell";
import {
  getProfileSettings,
  getSiteSettings,
  getSocialSettings,
} from "@/lib/content/settings";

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
    <html lang="en" className="dark overflow-scroll">
      <AppShell site={site} profile={profile} socials={socials}>
        {children}
      </AppShell>
    </html>
  );
}
