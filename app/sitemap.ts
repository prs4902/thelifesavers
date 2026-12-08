import type { MetadataRoute } from "next";

export default function sitemap(): MetadataRoute.Sitemap {
  return [
    {
      url: "https://example.com/",
      lastModified: "2026-12-08",
      changeFrequency: "weekly",
      priority: 1,
    },
    {
      url: "https://example.com/packages",
      lastModified: "2026-12-08",
      changeFrequency: "weekly",
      priority: 0.95,
    },
    {
      url: "https://example.com/explore-package-same-theme",
      lastModified: "2026-12-09",
      changeFrequency: "weekly",
      priority: 0.95,
    },
  ];
}
