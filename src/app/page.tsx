import { siteConfig } from "@/config/site-config";
import { NivasComingSoon } from "@/components/NivasComingSoon";

export default function HomePage() {
  const structuredData = {
    "@context": "https://schema.org",
    "@type": "HomeGoodsStore",
    name: siteConfig.brandName,
    alternateName: siteConfig.legacyBrand,
    url: siteConfig.siteUrl,
    logo: `${siteConfig.siteUrl}/brand/nivas-logo-transparent.png`,
    description: siteConfig.seo.description,
    sameAs: [siteConfig.instagramUrl],
    address: {
      "@type": "PostalAddress",
      addressLocality: siteConfig.location.city,
      addressRegion: siteConfig.location.state,
      addressCountry: "IN",
    },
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
