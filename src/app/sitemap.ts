import type { MetadataRoute } from "next";
import { siteConfig } from "@/config/site-config";
import { collections, collectionImage } from "@/data/collections";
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
        siteConfig.siteUrl + siteConfig.homeImage.url,
        `${siteConfig.siteUrl}/images/showroom/interior.webp`,
      ],
    },
    { url: siteConfig.siteUrl + "/journal", lastModified: stories.map(s => s.modified).sort().at(-1), changeFrequency: "weekly", priority: 0.8 },
    { url: siteConfig.siteUrl + "/collections", lastModified: siteConfig.homeModified },
    ...collections.map(item => ({
      url: siteConfig.siteUrl + item.href,
      lastModified: localPages.find(page => page.id === item.id)?.modified,
      images: [siteConfig.siteUrl + collectionImage(item)],
    })),
    ...stories.map((story) => ({
      url: siteConfig.siteUrl + storyPath(story),
      lastModified: story.modified,
      images: [siteConfig.siteUrl + "/images/" + story.cover.id + ".webp"],
      priority: 0.7,
    })),
  ];
}
