import type { MetadataRoute } from "next";

import { getProfileSettings, getSiteSettings } from "@/lib/content/settings";

export default async function manifest(): Promise<MetadataRoute.Manifest> {
  const [site, profile] = await Promise.all([
    getSiteSettings(),
    getProfileSettings(),
  ]);

  return {
    name: site.siteTitle,
    short_name: profile.name,
    description: site.siteDescription,
    start_url: "/",
    display: "standalone",
    background_color: "#09090b",
    theme_color: "#09090b",
    icons: [
      { src: profile.profileImage, sizes: "any", type: "image/jpeg" },
    ],
  };
}
