import { siteConfig } from "@/config/site-config";
import { Header } from "@/components/layout/Header";
import { Footer } from "@/components/layout/Footer";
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

export default function HomePage() {
  const structuredData = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "HomeGoodsStore",
        "@id": `${siteConfig.siteUrl}/#store`,
        name: siteConfig.brandName,
        alternateName: siteConfig.legacyBrand,
        url: siteConfig.siteUrl,
        logo: `${siteConfig.siteUrl}/brand/nivas-logo-transparent.png`,
        image: `${siteConfig.siteUrl}/images/showroom/bistupur.webp`,
        description: siteConfig.seo.description,
        telephone: siteConfig.phone,
        hasMap: siteConfig.mapsUrl,
        sameAs: [siteConfig.instagramUrl],
        address: {
          "@type": "PostalAddress",
          streetAddress: siteConfig.location.street,
          postalCode: siteConfig.location.postalCode,
          addressLocality: siteConfig.location.city,
          addressRegion: siteConfig.location.state,
          addressCountry: "IN",
        },
      },
      {
        "@type": "WebSite",
        "@id": `${siteConfig.siteUrl}/#website`,
        url: siteConfig.siteUrl,
        name: siteConfig.brandName,
        publisher: {
          "@id": `${siteConfig.siteUrl}/#store`,
        },
        inLanguage: "en-IN",
      },
    ],
  };

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(structuredData).replace(/</g, "\\u003c") }}
      />
      <a className="skip" href="#main">Skip to content</a>
      <BrandLoader />
      <Header />
      <main id="main">
        <Hero />
        <CampaignBanner />
        <BrandStory />
        <Collections />
        <MaterialExperience />
        <LifestyleGallery />
        <BrandsCarousel />
        <InstagramReels />
        <Showroom />
        <Contact />
        <FinalCTA />
      </main>
      <Footer />
      <ScrollMotion />
    </>
  );
}
