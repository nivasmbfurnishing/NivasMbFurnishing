import type { MetadataRoute } from "next";
import { siteConfig } from "@/config/site-config";

export default function sitemap(): MetadataRoute.Sitemap {
  return [
    {
      url: siteConfig.siteUrl,
      lastModified: new Date("2026-12-19"),
      changeFrequency: "weekly",
      priority: 1,
      images: [
        `${siteConfig.siteUrl}/images/christmas-card.jpg`,
        `${siteConfig.siteUrl}/images/salon.webp`,
      ],
    },
  ];
}
