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
      url: "https://thelifesavers.in/health-packages",
      lastModified: "2026-12-10",
      changeFrequency: "weekly",
      priority: 0.98,
    },
  ];
}
