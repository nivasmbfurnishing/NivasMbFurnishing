import { siteConfig } from "@/config/site-config";
import { JournalSpread } from "@/components/journal/JournalSpread";
import { BrandLoader } from "@/components/home/BrandLoader";
import { Hero } from "@/components/home/Hero";
import { CampaignBanner } from "@/components/home/CampaignBanner";
import { ScrollMotion } from "@/components/home/ScrollMotion";
import { Collections } from "@/components/home/Collections";
import { LifestyleGallery } from "@/components/home/LifestyleGallery";
import { BrandsCarousel } from "@/components/home/BrandsCarousel";
import { InstagramReels } from "@/components/home/InstagramReels";
import { Contact } from "@/components/home/Contact";
import { BrandStory, MaterialExperience, Showroom, FinalCTA } from "@/components/home/Editorial";

const homePageSchema = {
  "@context": "https://schema.org",
  "@type": "WebPage",
  "@id": `${siteConfig.siteUrl}/#webpage`,
  url: siteConfig.siteUrl,
  name: siteConfig.seo.title,
  isPartOf: { "@id": `${siteConfig.siteUrl}/#website` },
  mainEntity: { "@id": `${siteConfig.siteUrl}/#store` },
  primaryImageOfPage: {
    "@type": "ImageObject",
    url: siteConfig.siteUrl + siteConfig.homeImage.url,
    width: siteConfig.homeImage.width,
    height: siteConfig.homeImage.height,
  },
};

export default function HomePage() {
  return (
    <>
      <link rel="preload" as="image" fetchPriority="high" href="/images/living-mobile.webp" media="(max-aspect-ratio: 4/5)" />
      <link rel="preload" as="image" fetchPriority="high" href={siteConfig.homeImage.url} media="(aspect-ratio > 4/5)" />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(homePageSchema).replace(/</g, "\\u003c") }}
      />
      <BrandLoader />
      <main id="main">
        <Hero />
        <InstagramReels />
        <CampaignBanner />
        <BrandStory />
        <LifestyleGallery />
        <Collections />
        <MaterialExperience />
        <BrandsCarousel />
        <JournalSpread />
        <Showroom />
        <Contact />
        <FinalCTA />
      </main>
      <ScrollMotion />
    </>
  );
}
