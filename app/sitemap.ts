import type { MetadataRoute } from "next";
import { HEALTH_PACKAGES } from "@/data/healthPackages";
import { SITE_URL } from "@/data/siteConfig";

export default function sitemap(): MetadataRoute.Sitemap {
  const lastModified = "2026-12-09";

  const packageEntries: MetadataRoute.Sitemap = HEALTH_PACKAGES.map((pkg) => ({
    url: `${SITE_URL}/packages/${pkg.slug}`,
    lastModified,
    changeFrequency: "weekly",
    priority: 0.9,
  }));

  return [
    {
      url: `${SITE_URL}/`,
      lastModified,
      changeFrequency: "weekly",
      priority: 1,
    },
    {
      url: `${SITE_URL}/packages`,
      lastModified,
      changeFrequency: "weekly",
      priority: 0.95,
    },
    ...packageEntries,
  ];
}
