import { siteConfig } from "@/config/site-config";
import { NivasComingSoon } from "@/components/NivasComingSoon";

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
        image: `${siteConfig.siteUrl}/images/christmas-card.jpg`,
        description: siteConfig.seo.description,
        sameAs: [siteConfig.instagramUrl],
        address: {
          "@type": "PostalAddress",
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
        dangerouslySetInnerHTML={{ __html: JSON.stringify(structuredData) }}
      />
      <NivasComingSoon />
    </>
  );
}
