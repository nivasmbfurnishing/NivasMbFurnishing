import { wallpapersGuide } from "@/content/journal/wallpapers-guide";
import { curtainsGuide } from "@/content/journal/curtains-guide";
import { blindsGuide } from "@/content/journal/blinds-guide";
import { upholsteryGuide } from "@/content/journal/upholstery-guide";
import { tablewareGuide } from "@/content/journal/tableware-guide";
import type { Tool } from "./estimates";
import { bistupur } from "@/content/journal/bistupur";
import { curtains } from "@/content/journal/curtains";
import { furnishing } from "@/content/journal/furnishing";
import { upholstery } from "@/content/journal/upholstery";
import { bedding } from "@/content/journal/bedding";
import { blinds } from "@/content/journal/blinds";
import { flooring } from "@/content/journal/flooring";
import { bedsheetsBistupur } from "@/content/journal/bedsheets-bistupur";
import { collections, materials, rooms } from "./collections";

export type Photo = { id: string; alt: string };
export type Story = {
  slug: string;
  category: string;
  title: string;
  subtitle: string;
  seoTitle: string;
  description: string;
  intro: string;
  published: string;
  modified: string;
  cover: Photo;
  photoNote?: string;
  source?: { href: string; label: string };
  guide?: {
    id: Tool;
    links: (keyof typeof originals)[];
    references: [string, string][];
    table: [string, string, string][];
    faq: [string, string][];
  };
  chapters: {
    heading: string;
    paragraphs: string[];
    quote?: string;
    collection?: string;
    spread?: { photos: (string | Photo)[]; caption: string };
  }[];
};

const originals = { bistupur, curtains, furnishing, upholstery, bedding, blinds, flooring, bedsheetsBistupur };
const guides = [wallpapersGuide, curtainsGuide, blindsGuide, upholsteryGuide, tablewareGuide];
export const stories: Story[] = [...Object.values(originals), ...guides];

export function readingList(story: Story) {
  const links = story.guide?.links.map(key => originals[key]) ?? [];
  for (const other of guides) {
    if (other.guide?.links.some(key => originals[key] === story)) links.push(other);
  }
  if (story === curtainsGuide) links.push(blindsGuide);
  if (story === blindsGuide) links.push(curtainsGuide);
  return links;
}

export function findPhoto(id: string | Photo): Photo {
  if (typeof id !== "string") return id;
  const photo = [...rooms, ...collections, ...materials].find((item) => item.id === id);
  if (!photo) throw new Error("Unknown Journal photo " + id);
  return photo;
}

export function stats(story: Story) {
  const words = [story.intro, ...(story.guide?.faq.flat() ?? []), ...(story.guide?.table.flat() ?? []), ...story.chapters.flatMap((c) => [c.heading, ...c.paragraphs])]
    .join(" ").trim().split(/\s+/).length;
  return { words, minutes: Math.ceil(words / 225) };
}

export const formatDate = (date: string) => new Intl.DateTimeFormat("en-IN", {
  day: "numeric", month: "long", year: "numeric", timeZone: "Asia/Kolkata",
}).format(new Date(date));

export const storySeparator = (story: Story) => /[?!.]$/.test(story.title) ? " " : story.guide ? " – " : ": ";
export const storyTitle = (story: Story) => story.title + storySeparator(story) + story.subtitle;
export const storyPath = (story: Story) => "/journal/" + story.slug;
