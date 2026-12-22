export const collections = [
  {
    id: "curtains", title: "Curtains & Drapes", label: "Curtains", groups: ["Windows"],
    href: "/curtains-jamshedpur", slug: "curtains",
    alt: "Sunlight filtering through sheer curtains and full-length caramel drapes",
  },
  {
    id: "wallpapers", title: "Wallpapers", label: "Wallpapers", groups: ["Walls & Floors"],
    href: "/collections/wallpapers", slug: "wallpapers", image: "collections/garden",
    alt: "Ochre leaves and fine branches on a deep teal botanical wallpaper",
  },
  {
    id: "upholstery", title: "Upholstery & Sofa Fabrics", label: "Sofa Fabrics", groups: ["Living"],
    href: "/sofa-fabric-jamshedpur", slug: "sofa-fabrics",
    alt: "A striped throw over the piped arm of an olive upholstered sofa",
  },
  {
    id: "blinds", title: "Blinds & Window Solutions", label: "Blinds", groups: ["Windows"],
    href: "/blinds-jamshedpur", slug: "blinds",
    alt: "A folded fabric blind above a wooden desk overlooking the garden",
  },
  {
    id: "bedding", title: "Bedsheets & Bedding", label: "Bedding", groups: ["Bedroom"],
    href: "/collections/bedding", slug: "bedding",
    alt: "An embroidered ivory duvet with striped pillows in morning light",
  },
  {
    id: "flooring", title: "Wooden Flooring", label: "Wooden Flooring", groups: ["Walls & Floors"],
    href: "/wooden-flooring-jamshedpur", slug: "wooden-flooring",
    alt: "Sunlight across honey-toned herringbone flooring beside a linen armchair",
  },
  {
    id: "mattresses", title: "Mattresses", label: "Mattresses", groups: ["Bedroom"],
    href: "/mattresses-jamshedpur", slug: "mattresses",
    alt: "A cream quilted mattress on a linen-covered bed base",
  },
  {
    id: "tableware", title: "Crockery & Tableware", label: "Crockery", groups: ["Dining"],
    href: "/collections/crockery", slug: "crockery",
    alt: "Delicate blue floral crockery, a crystal glass and a linen napkin",
  },
  {
    id: "cushions", title: "Cushions & Covers", label: "Cushions", groups: ["Living", "Bedroom"],
    href: "/collections/cushions", slug: "cushions",
    alt: "Rust floral and velvet cushions layered with a smaller embroidered cover",
  },
  {
    id: "decor", title: "Home Décor", label: "Home Décor", groups: ["Living", "Dining"],
    href: "/collections/home-decor", slug: "home-decor",
    alt: "A group of sculptural stoneware vessels on a wooden sideboard",
  },
];

export type Collection = (typeof collections)[number];
export const collectionImage = (item: Collection) => "/images/" + (item.image ?? item.id) + ".webp";

export const materials = [
  { id: "linen", title: "Woven linen", alt: "Open strands in a fold of undyed linen" },
  { id: "velvet", title: "Velvet", alt: "Light across the nap of burgundy velvet" },
  { id: "embroidery", title: "Embroidered cotton", alt: "Raised floral stitching on cotton in ivory and russet" },
  { id: "silk", title: "Raw silk", alt: "The irregular weave of green silk in pleats" },
];

export const rooms = [
  { id: "living", name: "The Living Room", category: "upholstery", link: "Explore sofa fabrics", alt: "A sunlit linen sofa with embroidered cushions, drapes and a walnut table" },
  { id: "bedroom", name: "The Bedroom", category: "bedding", link: "Explore bedding", alt: "Embroidered olive and ivory bedding under a soft upholstered headboard" },
  { id: "dining", name: "The Dining Room", category: "tableware", link: "Explore tableware", alt: "Sunlight across a linen dining table with blue and white china" },
  { id: "windows", name: "The Art of Windows", category: "curtains", link: "Explore curtains", alt: "Ivory curtains billowing through tall arched windows overlooking a garden" },
];
