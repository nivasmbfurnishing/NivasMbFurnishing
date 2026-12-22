import { Suspense } from "react";
import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowUpRight } from "lucide-react";
import { StoryPreview } from "@/components/journal/JournalSpread";
import { siteConfig } from "@/config/site-config";
import { collections } from "@/data/collections";
import { findPhoto, formatDate, stats, stories, storyPath, storySeparator, storyTitle } from "@/data/journal";

type Params = { params: Promise<{ slug: string }> };

export function generateStaticParams() {
  return stories.map(({ slug }) => ({ slug }));
}

async function getStory(params: Params["params"]) {
  const { slug } = await params;
  return stories.find((story) => story.slug === slug) ?? notFound();
}

export async function generateMetadata({ params }: Params): Promise<Metadata> {
  const story = await getStory(params);
  const { seoTitle: title, description, cover } = story;
  const images = [{ url: "/images/" + cover.id + ".jpg", width: 1200, height: 630, alt: cover.alt }];
  return {
    title, description, alternates: { canonical: storyPath(story) },
    openGraph: {
      type: "article", siteName: siteConfig.brandName, locale: "en_IN", title: storyTitle(story),
      url: storyPath(story), description, images, publishedTime: story.published, modifiedTime: story.modified,
      authors: [siteConfig.brandName], section: story.category,
    },
    twitter: { card: "summary_large_image", title, description, images },
  };
}

export default function ArticlePage({ params }: Params) {
  return (
    <main id="main" className="journal-page">
      <Suspense
        fallback={
          <div className="feature-heading wrap">
            <p className="eyebrow">The NIVAS Journal</p>
          </div>
        }
      >
        <ArticleBody params={params} />
      </Suspense>
    </main>
  );
}

async function ArticleBody({ params }: Params) {
  const story = await getStory(params);
  const { siteUrl, brandName } = siteConfig;
  const { minutes, words } = stats(story);
  const url = siteUrl + storyPath(story);
  const title = storyTitle(story);
  const publisher = {
    "@type": "Organization", name: brandName, url: siteUrl,
    logo: { "@type": "ImageObject", url: siteUrl + "/brand/nivas-logo-transparent.png" },
  };
  const data = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "BlogPosting", "@id": url + "#article", url,
        mainEntityOfPage: { "@type": "WebPage", "@id": url },
        headline: title, description: story.description, articleSection: story.category,
        image: [siteUrl + "/images/" + story.cover.id + ".webp", siteUrl + "/images/" + story.cover.id + ".jpg"],
        datePublished: story.published, dateModified: story.modified, inLanguage: "en-IN",
        wordCount: words, timeRequired: "PT" + minutes + "M", author: publisher, publisher,
        citation: story.source?.href,
        isPartOf: { "@type": "Blog", name: "The NIVAS Journal", url: siteUrl + "/journal" },
      },
      {
        "@type": "BreadcrumbList",
        itemListElement: [
          { "@type": "ListItem", position: 1, name: "Home", item: siteUrl },
          { "@type": "ListItem", position: 2, name: "The NIVAS Journal", item: siteUrl + "/journal" },
          { "@type": "ListItem", position: 3, name: title, item: url },
        ],
      },
    ],
  };
  const related = stories.length > 1 ? stories[(stories.indexOf(story) + 1) % stories.length] : undefined;
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(data).replace(/</g, "\\u003c") }} />
      <article className="feature">
        <div className="reading-progress" aria-hidden="true" />
        <header className="feature-heading wrap">
          <nav aria-label="Breadcrumb">
            <Link href="/#home">Home</Link><span>/</span><Link href="/journal">Journal</Link><span>/</span>
            <span aria-current="page">{story.category}</span>
          </nav>
          <h1>{story.title}<span className="sr-only">{storySeparator(story)}</span><em>{story.subtitle}</em></h1>
          <p>{story.intro}</p>
          <div className="story-meta">
            <span>{brandName}</span><i />
            <time dateTime={story.published}>{formatDate(story.published)}</time>
            <i />{minutes} min read
          </div>
        </header>
        <div className="feature-cover">
          <Image src={"/images/" + story.cover.id + ".webp"} alt={story.cover.alt} fill sizes="100vw" />
        </div>
        <div className="feature-content">
          {story.chapters.map(({ heading, paragraphs, quote, spread, collection }, i) => {
            const category = collections.find((c) => c.id === collection);
            return (
              <section key={heading}>
                <div className="reading-column">
                  <h2><span aria-hidden="true">{String(i + 1).padStart(2, "0")}</span>{heading}</h2>
                  {paragraphs.map((paragraph) => <p key={paragraph}>{paragraph}</p>)}
                  {category && (
                    <Link className="ink-link" href={category.href ?? "/#collection-" + category.id}>Explore {category.title} <ArrowUpRight /></Link>
                  )}
                </div>
                {quote && <aside className="pull-quote">{quote}</aside>}
                {spread && (
                  <figure className="feature-spread">
                    <div className={"photo-row photos-" + spread.photos.length}>
                      {spread.photos.map(findPhoto).map((photo) => (
                        <div key={photo.id}>
                          <Image src={"/images/" + photo.id + ".webp"} alt={photo.alt} fill
                            sizes={spread.photos.length === 1 ? "auto, min(92vw, 1190px)" : spread.photos.length === 2 ? "auto, min(46vw, 590px)" : "auto, min(30vw, 390px)"} />
                        </div>
                      ))}
                    </div>
                    <figcaption>{spread.caption}</figcaption>
                  </figure>
                )}
              </section>
            );
          })}
          <div className="reading-column endnote">
            {story.source && <p>Opening coverage in <a href={story.source.href}>{story.source.label}</a></p>}
            <p>{story.photoNote ?? "Room studies and textile details are AI-generated styling illustrations. Visit the showroom to see the current collection."}</p>
          </div>
        </div>
      </article>
      <section className="journal-end wrap">
        <div>
          <p className="eyebrow">Bistupur, Jamshedpur</p>
          <h2>See the fabrics<br /><em>in person.</em></h2>
          <Link className="button wine" href="/#showroom">Visit our showroom <ArrowUpRight /></Link>
          <Link className="ink-link" href="/#contact">Contact NIVAS <ArrowUpRight /></Link>
        </div>
        {related && <div><h2 className="eyebrow">Read next</h2><StoryPreview story={related} /></div>}
      </section>
    </>
  );
}
