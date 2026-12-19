import type { MetadataRoute } from "next";
import { siteConfig } from "@/config/site-config";

export default function sitemap(): MetadataRoute.Sitemap {
  return [
    {
      url: siteConfig.siteUrl,
      changeFrequency: "weekly",
      priority: 1,
      images: [
        `${siteConfig.siteUrl}/images/living.webp`,
        `${siteConfig.siteUrl}/images/showroom/interior.webp`,
      ],
    },
  ];
}
