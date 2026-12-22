import type { MetadataRoute } from "next";
import { siteConfig } from "@/config/site-config";
import { localPages } from "@/content/local-pages";
import { stories, storyPath } from "@/data/journal";

export default function sitemap(): MetadataRoute.Sitemap {
  return [
    {
      url: siteConfig.siteUrl,
      lastModified: siteConfig.homeModified,
      changeFrequency: "weekly",
      priority: 1,
      images: [
        `${siteConfig.siteUrl}/images/living.webp`,
        `${siteConfig.siteUrl}/images/showroom/interior.webp`,
      ],
    },
    { url: siteConfig.siteUrl + "/journal", lastModified: stories.map(s => s.modified).sort().at(-1), changeFrequency: "weekly", priority: 0.8 },
    ...localPages.map(page => ({ url: siteConfig.siteUrl + "/" + page.slug, lastModified: page.modified })),
    ...stories.map((story) => ({
      url: siteConfig.siteUrl + storyPath(story),
      lastModified: story.modified,
      images: [siteConfig.siteUrl + "/images/" + story.cover.id + ".webp"],
      priority: 0.7,
    })),
  ];
}
