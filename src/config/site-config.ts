const phone = "+919110063167";

export const siteConfig = {
  brandName: "NIVAS by MB Furnishing",
  shortBrandName: "NIVAS",
  alternateName: "NIVAS by M B Furnishing",
  geo: { latitude: 22.7928218, longitude: 86.1847978 },
  hours: { opens: "10:00", closes: "20:30" },
  displayHours: "Wed–Mon, 10:00 AM – 8:30 PM (Closed Tuesdays)",
  homeModified: "2026-12-31",
  homeImage: {
    url: "/images/living.webp",
    width: 1672,
    height: 941,
    alt: "A sunlit linen sofa with embroidered cushions and curtains at NIVAS by MB Furnishing",
  },
  legacyBrand: "MB Furnishing",
  siteUrl: "https://www.nivasbymbfurnishing.com",
  instagramUrl: "https://www.instagram.com/nivas.mbfurnishing/",
  phone,
  whatsappUrl: "https://wa.me/" + phone.slice(1),
  displayPhone: "+91 91100 63167",
  // The link in the Instagram bio includes a fixed origin. Keep only the destination.
  mapsUrl: "https://www.google.com/maps/dir/?api=1&destination=NIVAS+by+M+B+Furnishing%2C+Bistupur%2C+Jamshedpur&destination_place_id=ChIJzX8AXLDj9TkRwvQj32KYEAc",
  mapEmbedUrl: "https://www.google.com/maps?q=NIVAS+by+M+B+Furnishing%2C+Bistupur+Market%2C+Jamshedpur%2C+Jharkhand+831001&output=embed&z=17&hl=en",
  location: {
    street: "199, Bistupur Market, Bistupur",
    city: "Jamshedpur",
    state: "Jharkhand",
    postalCode: "831001",
  },
  seo: {
    title: "NIVAS by MB Furnishing | Premium Home Furnishings & Décor in Jamshedpur",
    description:
      "Explore premium curtains, upholstery fabrics, bedding, blinds, wooden flooring and home décor at NIVAS by MB Furnishing in Bistupur, Jamshedpur.",
    keywords: [
      "NIVAS by MB Furnishing",
      "MB Furnishing",
      "home furnishing Jamshedpur",
      "curtains in Bistupur",
      "wooden flooring in Jamshedpur",
      "home décor Jamshedpur",
    ],
  },
} as const;

export const navigation = [
  { id: "home", label: "Home", href: "/#home" },
  { id: "reels", label: "Reels", href: "/#reels" },
  { id: "story", label: "Our Story", href: "/#story" },
  { id: "collections", label: "Collections", href: "/#collections" },
  { id: "journal", label: "Journal", href: "/journal" },
  { id: "contact", label: "Contact", href: "/#contact" },
];

export const isPreview = process.env.VERCEL_ENV === "preview" || process.env.NIVAS_PREVIEW === "1";
