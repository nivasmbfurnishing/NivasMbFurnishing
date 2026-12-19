const phone = "+919110063167";

export const siteConfig = {
  brandName: "NIVAS by MB Furnishing",
  shortBrandName: "NIVAS",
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
    street: "199, Bistupur Market",
    city: "Jamshedpur",
    state: "Jharkhand",
    postalCode: "831001",
  },
  seo: {
    title: "NIVAS by MB Furnishing | Premium Home Furnishings & Décor in Jamshedpur",
    description:
      "Explore premium curtains, upholstery fabrics, bedding, blinds and home décor at NIVAS by MB Furnishing in Bistupur, Jamshedpur. Plan a visit to the showroom.",
    keywords: [
      "NIVAS by MB Furnishing",
      "MB Furnishing",
      "home furnishing Jamshedpur",
      "curtains in Bistupur",
      "home décor Jamshedpur",
    ],
  },
} as const;

export const navigation = [
  { id: "home", label: "Home" },
  { id: "story", label: "Our Story" },
  { id: "collections", label: "Collections" },
  { id: "gallery", label: "Gallery" },
  { id: "brands", label: "Brands" },
  { id: "reels", label: "Reels" },
  { id: "showroom", label: "Showroom" },
  { id: "contact", label: "Contact" },
];

export const isPreview = process.env.VERCEL_ENV === "preview" || process.env.NIVAS_PREVIEW === "1";
