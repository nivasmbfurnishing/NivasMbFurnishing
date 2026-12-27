import { ContactLink } from "@/components/ui/ContactLink";
import { Planner } from "@/components/journal/Planner";
import { JournalEvents } from "@/components/journal/JournalEvents";
import { Suspense } from "react";
import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowUpRight } from "lucide-react";
import { StoryPreview } from "@/components/journal/JournalSpread";
import { siteConfig } from "@/config/site-config";
import { collections } from "@/data/collections";
import { readingList, findPhoto, formatDate, stats, stories, storyPath, storySeparator, storyTitle } from "@/data/journal";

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
  const images = story.guide ? [{ url: "/images/" + cover.id + ".webp", alt: cover.alt }] : [{ url: "/images/" + cover.id + ".jpg", width: 1200, height: 630, alt: cover.alt }];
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
  const publisher = { "@id": siteUrl + "/#store" };
  const { guide } = story;
  const links = readingList(story);
  const data = {
    "@context": "https://schema.org",
    "@graph": [
      { "@type": "WebPage", "@id": url, url, name: title, inLanguage: "en-IN",
        mainEntity: { "@id": url + "#article" }, publisher, breadcrumb: { "@id": url + "#trail" } },
      {
        "@type": "BlogPosting", "@id": url + "#article", url,
        mainEntityOfPage: { "@type": "WebPage", "@id": url },
        headline: title, description: story.description, articleSection: story.category,
        image: [siteUrl + "/images/" + story.cover.id + ".webp", ...(guide ? [] : [siteUrl + "/images/" + story.cover.id + ".jpg"])],
        datePublished: story.published, dateModified: story.modified, inLanguage: "en-IN",
        wordCount: words, timeRequired: "PT" + minutes + "M", author: publisher, publisher,
        citation: guide?.references.map(([,href]) => href) ?? story.source?.href,
        isPartOf: { "@type": "Blog", name: "The NIVAS Journal", url: siteUrl + "/journal" },
      },
      {
        "@type": "BreadcrumbList", "@id": url + "#trail",
        itemListElement: [
          { "@type": "ListItem", position: 1, name: "Home", item: siteUrl },
          { "@type": "ListItem", position: 2, name: "The NIVAS Journal", item: siteUrl + "/journal" },
          { "@type": "ListItem", position: 3, name: title, item: url },
        ],
      },
    ],
  };
  const related = links[0] ?? stories[(stories.indexOf(story) + 1) % stories.length];
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(data).replace(/</g, "\\u003c") }} />
      <JournalEvents key={story.slug} slug={story.slug} category={story.category} />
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
          <Image src={"/images/" + story.cover.id + ".webp"} alt={story.cover.alt} preload fill sizes="100vw" />
        </div>
        <div className="feature-content">
          {guide && <nav aria-label="In this guide" className="reading-column guide-index">
            <h2>In this guide</h2>
            <a href="#planner">{guide.id === "tableware" ? "Dinner set selector" : "Jump to calculator"} ↓</a>
            {story.chapters.map(({heading}, i) => <a key={heading} href={"#part-"+i}>{heading}</a>)}
            <a href="#questions">Frequently asked questions</a>
          </nav>}
          {story.chapters.map(({ heading, paragraphs, quote, spread, collection }, i) => {
            const category = collections.find((c) => c.id === collection);
            return (
              <section key={heading} id={"part-"+i}>
                <div className="reading-column">
                  <h2><span aria-hidden="true">{String(i + 1).padStart(2, "0")}</span>{heading}</h2>
                  {paragraphs.map((paragraph) => <p key={paragraph}>{paragraph}</p>)}
                  {guide && i === 0 && <>
                    <Planner id={guide.id} />
                    <div className="guide-table" role="region" aria-label="Comparison" tabIndex={0}>
                      <table>
                        <thead><tr>{guide.table[0].map(cell => <th key={cell} scope="col">{cell}</th>)}</tr></thead>
                        <tbody>{guide.table.slice(1).map(row => <tr key={row[0]}>{row.map((cell,j) => j === 0 ? <th scope="row" key={j}>{cell}</th> : <td key={j}>{cell}</td>)}</tr>)}</tbody>
                      </table>
                    </div>
                  </>}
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
          {guide && <section id="questions" className="reading-column guide-faq">
            <h2>Frequently asked questions</h2>
            {guide.faq.map(([q,a]) => <details key={q}><summary>{q}</summary><p>{a}</p></details>)}
          </section>}
          {links.length > 0 && <nav className="reading-column guide-index" aria-label="Related reading">
            <h2>Further reading</h2>
            {links.map(item => <Link key={item.slug} href={storyPath(item)}>{item.title} ↗</Link>)}
            {guide?.id === "tableware" && <Link href="/collections/home-decor">Home décor for the table ↗</Link>}
          </nav>}
          <div className="reading-column endnote">
            {guide && <p>Sources checked on {formatDate(story.modified)}
              {guide.references.map(([label,href]) => <a style={{ display: "block" }} key={href} href={href}>{label}</a>)}
            </p>}
            {story.source && <p>Opening coverage in <a href={story.source.href}>{story.source.label}</a></p>}
            <p>{story.photoNote ?? "Room studies and textile details are AI-generated styling illustrations. Visit the showroom to see the current collection."}</p>
          </div>
        </div>
      </article>
      <section className="journal-end wrap">
        <div>
          <p className="eyebrow">Bistupur, Jamshedpur</p>
          {guide ? <>
            <h2>Plan a visit<br /><em>to NIVAS.</em></h2>
            <ContactLink className="button wine" to="whatsapp" message={`Hello NIVAS, I read “${story.title}”. Could you help me compare options and prepare an estimate for my requirements?`}>Enquire on WhatsApp <ArrowUpRight /></ContactLink>
            <ContactLink className="ink-link" to="maps">Get directions <ArrowUpRight /></ContactLink>
          </> : <>
          <h2>See the fabrics<br /><em>in person.</em></h2>
          <Link className="button wine" href="/#showroom">Visit our showroom <ArrowUpRight /></Link>
          </>}
          <Link className="ink-link" href="/#contact">Contact NIVAS <ArrowUpRight /></Link>
        </div>
        {related && <div><h2 className="eyebrow">Read next</h2><StoryPreview story={related} /></div>}
      </section>
    </>
  );
}
