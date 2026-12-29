import { siteConfig } from "@/config/site-config";

export const storeGraph = {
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
      description:
        "Premium home furnishing, custom curtains, mattresses, wallpapers, blinds, and wooden flooring showroom in Bistupur, Jamshedpur.",
      telephone: siteConfig.phone,
      priceRange: "₹₹-₹₹₹",
      hasMap: siteConfig.mapsUrl,
      sameAs: [siteConfig.instagramUrl],
      geo: { "@type": "GeoCoordinates", ...siteConfig.geo },
      openingHoursSpecification: [
        {
          "@type": "OpeningHoursSpecification",
          dayOfWeek: [
            "Monday",
            "Wednesday",
            "Thursday",
            "Friday",
            "Saturday",
            "Sunday",
          ],
          ...siteConfig.hours,
        },
      ],
      address: {
        "@type": "PostalAddress",
        streetAddress: "199, Bistupur Market, Near Chhaganlal Dayaljee Jewellers",
        postalCode: siteConfig.location.postalCode,
        addressLocality: siteConfig.location.city,
        addressRegion: siteConfig.location.state,
        addressCountry: "IN",
      },
      brand: [
        { "@type": "Brand", name: "D'Decor" },
        { "@type": "Brand", name: "Sabyasachi" },
        { "@type": "Brand", name: "Nilaya by Asian Paints" },
        { "@type": "Brand", name: "King Koil" },
        { "@type": "Brand", name: "Sansaar" },
        { "@type": "Brand", name: "Marvel Blinds" },
        { "@type": "Brand", name: "Somfy" },
        { "@type": "Brand", name: "Noritake" },
      ],
      hasOfferCatalog: {
        "@type": "OfferCatalog",
        name: "Home Furnishings & Décor Collections",
        itemListElement: [
          { "@type": "Offer", itemOffered: { "@type": "Service", name: "Custom Curtains & Drapes" } },
          { "@type": "Offer", itemOffered: { "@type": "Service", name: "King Koil Mattresses" } },
          { "@type": "Offer", itemOffered: { "@type": "Service", name: "Designer Wallpapers" } },
          { "@type": "Offer", itemOffered: { "@type": "Service", name: "Motorized & Window Blinds" } },
          { "@type": "Offer", itemOffered: { "@type": "Service", name: "Wooden Flooring" } },
          { "@type": "Offer", itemOffered: { "@type": "Service", name: "Sofa Fabrics & Upholstery" } },
        ],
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
