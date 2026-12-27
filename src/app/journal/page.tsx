import type { Metadata } from "next";
import { JournalSpread } from "@/components/journal/JournalSpread";
import { siteConfig } from "@/config/site-config";
import { breadcrumbs } from "@/lib/structured-data";
import { stories, storyPath, storyTitle } from "@/data/journal";

const title = "The NIVAS Journal | Stories for Beautiful Living";
const description = "Read the NIVAS Journal for practical ideas on curtains, upholstery and thoughtful home styling from Bistupur, Jamshedpur.";
const cover = stories[0].cover;
const images = [{ url: "/images/" + cover.id + ".jpg", width: 1200, height: 630, alt: cover.alt }];

export const metadata: Metadata = {
  title, description, alternates: { canonical: "/journal" },
  openGraph: { type: "website", title, description, url: "/journal", siteName: siteConfig.brandName, locale: "en_IN", images },
  twitter: { card: "summary_large_image", title, description, images },
};

export default function JournalPage() {
  const journal = {
    "@context": "https://schema.org", "@type": "Blog", name: "The NIVAS Journal",
    url: siteConfig.siteUrl + "/journal", description,
    blogPost: stories.map((story) => ({
      "@type": "BlogPosting", headline: storyTitle(story), url: siteConfig.siteUrl + storyPath(story),
      datePublished: story.published, dateModified: story.modified,
      author: { "@type": "Organization", name: siteConfig.brandName, url: siteConfig.siteUrl },
      image: siteConfig.siteUrl + "/images/" + story.cover.id + (story.guide ? ".webp" : ".jpg"),
    })),
  };
  return (
    <main id="main" className="journal-page">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify([journal, breadcrumbs([{ name: "Journal", path: "/journal" }])]).replace(/</g, "\\u003c") }} />
      <JournalSpread index />
    </main>
  );
}
