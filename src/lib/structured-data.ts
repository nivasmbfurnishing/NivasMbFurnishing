import { siteConfig } from "@/config/site-config";

export const storeGraph = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "HomeGoodsStore",
      "@id": `${siteConfig.siteUrl}/#store`,
      name: siteConfig.brandName,
      alternateName: siteConfig.alternateName,
      url: siteConfig.siteUrl,
      logo: `${siteConfig.siteUrl}/brand/nivas-logo-transparent.png`,
      image: `${siteConfig.siteUrl}/images/showroom/bistupur.webp`,
      description: siteConfig.seo.description,
      telephone: siteConfig.phone,
      hasMap: siteConfig.mapsUrl,
      sameAs: [siteConfig.instagramUrl],
      geo: { "@type": "GeoCoordinates", ...siteConfig.geo },
      openingHoursSpecification: {
        "@type": "OpeningHoursSpecification",
        dayOfWeek: ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday", "Sunday"],
        ...siteConfig.hours,
      },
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

export function breadcrumbs(items: { name: string; path: string }[]) {
  return {
    "@context": "https://schema.org", "@type": "BreadcrumbList",
    itemListElement: [{ name: "Home", path: "/" }, ...items].map(({ name, path }, i) => ({
      "@type": "ListItem", position: i + 1, name, item: new URL(path, siteConfig.siteUrl).href,
    })),
  };
}
