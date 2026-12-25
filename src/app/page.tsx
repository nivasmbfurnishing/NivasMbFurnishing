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
import { BrandStory, MaterialExperience, Showroom } from "@/components/home/Editorial";
import { FinalCTA } from "@/components/home/infinite-home/FinalCTA";

export default function HomePage() {
  return (
    <>
      <link rel="preload" as="image" fetchPriority="high" href="/images/living-mobile.webp" media="(max-aspect-ratio: 4/5)" />
      <link rel="preload" as="image" fetchPriority="high" href="/images/living.webp" media="(aspect-ratio > 4/5)" />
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
