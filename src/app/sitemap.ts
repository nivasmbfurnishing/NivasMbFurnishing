import type { MetadataRoute } from "next";
import { siteConfig } from "@/config/site-config";

export default function sitemap(): MetadataRoute.Sitemap {
  return [
    {
      url: siteConfig.siteUrl,
      lastModified: new Date("2026-12-18"),
      changeFrequency: "weekly",
      priority: 1,
    },
  ];
}
