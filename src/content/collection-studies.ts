export type Study = {
  image: string;
  title: string;
  alt: string;
  showroom?: boolean;
};

export type CollectionStudy = {
  hero?: { image: string; alt: string };
  headline: string;
  focus: string;
  styles: Study[];
  brands: string[];
  note: string;
  visit: string;
  interest: string;
};

export const visits: Record<string, string> = {
  library: "Fabric books arranged around the selection table at NIVAS",
  entry: "Fabric rails and a round mirror at the entrance to NIVAS",
  window: "A sofa beside the sheer curtain display at NIVAS",
  glass: "Vases and glassware beside the Bistupur showroom windows",
  greenery: "Small planters and folded linens at NIVAS",
  figurines: "Figurines and sculpture on the window shelves at NIVAS",
  front: "The NIVAS showroom on Bistupur Market",
  consultation: "Consultation tables inside NIVAS",
  linen: "Shelves of bed linen in the Bistupur showroom",
  king: "King Koil mattresses on display at NIVAS",
};

export const studies: Record<string, CollectionStudy> = {
  curtains: {
    headline: "Light, in layers.", focus: "Sheers, drapes and the space between",
    styles: [
      { image: "windows", title: "Airy sheers", alt: "Pale sheers blowing across a row of arched windows" },
      { image: "merlot-drapes", title: "Velvet drapes", alt: "Deep merlot fabric hanging in close, heavy folds" },
      { image: "collections/window", title: "A layered window", alt: visits.window, showroom: true },
    ],
    brands: ["ddecor", "sansaar"], visit: "library", interest: "sheers, lined drapes and curtain fabrics",
    note: "Compare the way a D’Decor print gathers with the way a textured Sansaar weave hangs. Hold each over a sheer to judge the change in colour.",
  },
  wallpapers: {
    hero: { image: "collections/wall-room", alt: "Crane and passion flower wallpaper in a green sitting room with a velvet armchair" },
    headline: "Walls that tell a story.", focus: "A wallpaper book in three moods",
    styles: [
      { image: "collections/garden", title: "Botanical", alt: "Gold and rust foliage winding across a teal wall above a timber console" },
      { image: "collections/floral", title: "Small florals", alt: "Rows of cream flowers on a madder red wall above a linen headboard" },
      { image: "collections/grass", title: "Woven neutrals", alt: "Side light revealing the fine horizontal grain of a straw-coloured wallcovering" },
    ],
    brands: ["nilaya","sabyasachi"], visit: "entry", interest: "Nilaya wallpapers and the Sabyasachi Designer Collection",
    note: "The Sabyasachi Designer Collection for Nilaya by Asian Paints is a starting point for rooms built around pattern. Ask about the current books in Bistupur. Compare an entire repeat with a detail before choosing a colourway.",
  },
  upholstery: {
    headline: "The shape of a weave.", focus: "Across the seat and around the arm",
    styles: [
      { image: "collections/settee", title: "Tailored curves", alt: "Pale green upholstery wrapped around a curved sofa arm at NIVAS", showroom: true },
      { image: "velvet", title: "Velvet pile", alt: "Highlights along the folds of burgundy velvet" },
      { image: "journal-living", title: "A neutral ground", alt: "A cream sofa with printed cushions and a contrasting patterned rug" },
    ],
    brands: ["sansaar","ddecor"], visit: "consultation", interest: "sofa fabrics and upholstery swatches",
    note: "With Sansaar and D’Decor fabrics, start by checking which swatches are suitable for seating. Feel the difference between a raised weave and a smoother surface over a curved arm.",
  },
  blinds: {
    hero: { image: "collections/blind-room", alt: "Four woven roller blinds filtering light at different heights over a treetop view" },
    headline: "Daylight, measured.", focus: "Three ways to soften the sun",
    styles: [
      { image: "blinds", title: "Roman", alt: "Linen-coloured Roman blind in folds above a timber sill" },
      { image: "collections/venetian", title: "Venetian", alt: "Walnut slats casting narrow lines of light across a desk" },
      { image: "collections/zebra", title: "Zebra", alt: "Alternating sheer and opaque bands revealing a garden beyond a reading chair" },
    ],
    brands: ["marvel","somfy"], visit: "window", interest: "blind styles and motorised controls",
    note: "Ask about Marvel window blinds and Somfy motorisation. With an opening width and a photo of the recess, you can discuss which controls suit your particular window.",
  },
  bedding: {
    headline: "The quiet side of colour.", focus: "From the fitted sheet to the top layer",
    styles: [
      { image: "bedroom", title: "A contrasting throw", alt: "An olive throw adding a dark layer to pale bedding" },
      { image: "collections/linen", title: "Prints and sets", alt: visits.linen, showroom: true },
      { image: "linen", title: "A dry linen weave", alt: "Open threads visible through a fold of natural linen" },
    ],
    brands: ["ddecor"], visit: "greenery", interest: "bedsheet sizes, prints and coordinated bedding",
    note: "When comparing D’Decor bedding, check the dimensions on the pack. Look for the pillowcase count and the finished sheet size alongside the print.",
  },
  flooring: {
    hero: { image: "collections/floor-room", alt: "Sunlight across oak-toned planks leading through timber doors" },
    headline: "Follow the grain.", focus: "A study of light, tone and direction",
    styles: [
      { image: "flooring", title: "Herringbone", alt: "Honey-coloured herringbone parquet meeting the legs of an upholstered chair" },
      { image: "flooring-planks", title: "Dark planks", alt: "Long dark boards leading towards an olive armchair" },
      { image: "collections/ash", title: "Pale oak tones", alt: "Wide pale boards lit by tall windows next to a cream sofa" },
    ],
    brands: [], visit: "front", interest: "wooden flooring, including Lamiwood finishes and availability",
    note: "Lamiwood’s range includes engineered hardwood and hybrid laminate. Compare the surface material and board width alongside the pattern. Ask NIVAS about the finishes currently available in Jamshedpur.",
  },
  mattresses: {
    hero: { image: "collections/sleep-room", alt: "A channel-stitched cream mattress on a wooden bed with a loose white cover" },
    headline: "A more restful room.", focus: "Look beyond the surface",
    styles: [
      { image: "mattresses", title: "Quilted tops", alt: "A deep ivory mattress with a quilted top and stitched sides" },
      { image: "collections/king", title: "Compare side by side", alt: visits.king, showroom: true },
      { image: "collections/layers", title: "Edge and depth", alt: "A terracotta piped edge between a tufted top and woven mattress sides" },
    ],
    brands: ["king-koil"], visit: "linen", interest: "mattress sizes and King Koil options",
    note: "King Koil makes pocket spring, foam and latex mattresses. Compare how easily you can turn on each surface, then consider the height of the mattress on your own base.",
  },
  tableware: {
    headline: "Around the table.", focus: "From a single plate to a full setting",
    styles: [
      { image: "showroom/porcelain", title: "Painted borders", alt: "Blue, green and yellow floral borders on plates at NIVAS", showroom: true },
      { image: "collections/china", title: "Dinner sets", alt: "Patterned plates, cups and glassware on wooden shelves at NIVAS", showroom: true },
      { image: "dining", title: "Table linen", alt: "A long dining table laid with china, glassware and a pale cloth" },
    ],
    brands: ["noritake"], visit: "glass", interest: "crockery, dinner sets and serving pieces",
    note: "Noritake’s porcelain collections pair patterned rims with white centres. Check how the border looks once a smaller plate is stacked on top.",
  },
  cushions: {
    headline: "Small shifts in colour.", focus: "Print, stitch and silhouette",
    styles: [
      { image: "collections/bolster", title: "A striped bolster", alt: "Indigo striped bolster paired with a blue floral cushion" },
      { image: "embroidery", title: "Raised embroidery", alt: "Rust and gold floral threadwork on a natural ground" },
      { image: "reading", title: "A single accent", alt: "A patterned cushion on a cane chair next to a sheer curtain" },
    ],
    brands: ["ddecor"], visit: "consultation", interest: "cushion covers, sizes and prints",
    note: "Compare a velvet cover with a printed cotton or canvas option from D’Decor. A small difference in sheen becomes much clearer when the cushions sit together.",
  },
  decor: {
    headline: "Objects with presence.", focus: "Sculpture, scale and rhythm",
    styles: [
      { image: "collections/horses", title: "Sculptural forms", alt: "White horses rising from green waves in a tabletop sculpture", showroom: true },
      { image: "collections/elephants", title: "Metallic accents", alt: "Three gold-toned elephants on a curved stand at NIVAS", showroom: true },
      { image: "collections/rugs", title: "Pattern underfoot", alt: "Layered rugs in muted blue, ivory and warm brown at NIVAS", showroom: true },
    ],
    brands: [], visit: "figurines", interest: "decorative objects, vases and rugs",
    note: "The Bistupur edit brings together tabletop sculpture, decorative vessels and rugs. Send us a photograph of the piece you like for its maker, dimensions and current availability.",
  },
};
