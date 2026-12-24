import { collections } from "@/data/collections";

export const chapters = [
  {
    name: "The First Light", title: "Where Light", italic: "Meets Luxury.",
    description: "Discover curtains and blinds that transform the way light enters your home.",
    category: "curtains", link: "Explore Curtains & Blinds",
    photo: "windows", alt: "Ivory sheers lifting in the breeze along a gallery of arched windows.",
    stop: 25,
  },
  {
    name: "The Art of Rest", title: "The Beauty of", italic: "Slowing Down.",
    description: "Layers of comfort, thoughtfully chosen for your most personal space.",
    category: "bedding", link: "Explore Bedding",
    photo: "house/rest", alt: "Botanical cushions and an olive bolster over embroidered ivory bed linen.",
    stop: 46,
  },
  {
    name: "Gather Beautifully", title: "Gather", italic: "Beautifully.",
    description: "Thoughtful details for everyday meals and extraordinary gatherings.",
    category: "tableware", link: "Explore Dining & Crockery",
    photo: "dining", alt: "A sunlit dining table set with blue floral china, figs and fluted glasses.",
    stop: 69,
  },
  {
    name: "The Living Canvas", title: "Make Room for", italic: "Beautiful Living.",
    description: "Discover textures, colours and furnishings that make your home uniquely yours.",
    category: "upholstery", link: "Explore Living Room",
    photo: "house/salon", alt: "An olive sofa with embroidered cushions against a wall of painted birds and foliage.",
    stop: 93,
  },
];

export const collection = (id: string) => collections.find(item => item.id === id)!;

export const products = [
  { category: "curtains", x: 9, y: 24, detail: "Light sheers soften direct sunlight while keeping the bedroom bright." },
  { category: "cushions", x: 38, y: 51, detail: "Pair a botanical print with a plain bolster to pick up the colours in the leaves." },
  { category: "bedding", x: 19, y: 73, detail: "Embroidered bed linen adds texture to an ivory bed without introducing another colour." },
];

export const textures = [
  { name: "Olive upholstery", image: "upholstery", detail: "A close look at the nap and piping on a rounded sofa arm." },
  { name: "Woven linen", image: "linen", detail: "An open weave catches the light along each fold." },
  { name: "Burgundy velvet", image: "velvet", detail: "The pile shifts from claret to deep burgundy as the light changes." },
];
