import type { Metadata } from "next";
import { Collections } from "@/components/home/Collections";
import { siteConfig } from "@/config/site-config";
import { collections, collectionImage } from "@/data/collections";
import { breadcrumbs } from "@/lib/structured-data";

const title = "Home Furnishing Collections in Jamshedpur | NIVAS";
const description = "Explore curtains, designer wallpapers, bedding, wooden flooring, crockery and home décor from NIVAS by MB Furnishing in Bistupur.";
const images = [{ url: "/images/collections/library.webp", alt: "Fabric sample library at NIVAS in Bistupur" }];

export const metadata: Metadata = {
  title, description, alternates: { canonical: "/collections" },
  openGraph: { title, description, url: "/collections", type: "website", images, locale: "en_IN", siteName: siteConfig.brandName },
  twitter: { card: "summary_large_image", title, description, images },
};

export default function Directory() {
  const directory = {
    "@context": "https://schema.org", "@type": "CollectionPage", name: title, description,
    url: siteConfig.siteUrl + "/collections",
    mainEntity: { "@type": "ItemList", itemListElement: collections.map((item, index) => ({
      "@type": "ListItem", position: index + 1, name: item.title,
      url: siteConfig.siteUrl + item.href, image: siteConfig.siteUrl + collectionImage(item),
    })) },
  };
  const trail = breadcrumbs([{ name: "Collections", path: "/collections" }]);
  return (
    <main id="main" className="journal-page">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify([directory, trail]).replace(/</g, "\\u003c") }} />
      <Collections directory />
    </main>
  );
}
