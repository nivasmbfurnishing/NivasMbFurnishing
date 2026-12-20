import type { MetadataRoute } from "next";
import { siteConfig } from "@/config/site-config";
import { stories, storyPath } from "@/data/journal";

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
    { url: siteConfig.siteUrl + "/journal", changeFrequency: "weekly", priority: 0.8 },
    ...stories.map((story) => ({
      url: siteConfig.siteUrl + storyPath(story),
      lastModified: story.modified,
      images: [siteConfig.siteUrl + "/images/" + story.cover.id + ".webp"],
      priority: 0.7,
    })),
  ];
}
