import type { Metadata } from "next";
import Link from "next/link";
import Image from "next/image";
import { localPages } from "@/content/local-pages";
import { collections } from "@/data/collections";
import { stories, storyPath } from "@/data/journal";
import { siteConfig } from "@/config/site-config";
import { breadcrumbs } from "@/lib/structured-data";
import { Address } from "@/components/ui/Brand";
import { ContactLink } from "@/components/ui/ContactLink";

function getCollection(id: string) {
  const page = localPages.find(page => page.id === id);
  const photo = collections.find(photo => photo.id === id);
  if (!page || !photo) throw new Error("Missing local collection: " + id);
  return { page, photo };
}

export function collectionMetadata(id: string): Metadata {
  const { page, photo } = getCollection(id);
  const title = page.name + " in Bistupur, Jamshedpur | NIVAS";
  const path = "/" + page.slug;
  const description = page.intro;
  const images = [{ url: "/images/" + photo.id + ".webp", alt: photo.alt }];
  return {
    title, description, alternates: { canonical: path },
    openGraph: { title, description, url: path, images, type: "website", siteName: siteConfig.brandName, locale: "en_IN" },
    twitter: { card: "summary_large_image", title, description, images },
  };
}

export function LocalCollection({ id }: { id: string }) {
  const { page, photo } = getCollection(id);
  const article = stories.find(story => story.slug === page.journal);
  const trail = breadcrumbs([{ name: page.name, path: "/" + page.slug }]);
  return (
    <main id="main" className="journal-page">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(trail).replace(/</g, "\\u003c") }} />
      <article className="feature">
        <header className="feature-heading wrap">
          <nav aria-label="Breadcrumb"><Link href="/">Home</Link><span>/</span><span aria-current="page">{page.name}</span></nav>
          <h1>{page.name} in <em>Bistupur, Jamshedpur</em></h1>
          <p>{page.intro}</p>
        </header>
        <div className="feature-cover">
          <Image src={"/images/" + photo.id + ".webp"} alt={photo.alt} fill sizes="100vw" />
        </div>
        <div className="feature-content">
          {page.sections.map(({ heading, text }) => (
            <section className="reading-column" key={heading}><h2>{heading}</h2><p>{text}</p></section>
          ))}
          <section className="reading-column">
            <h2>Common questions</h2>
            <dl className="collection-faq">{page.faqs.map(({ question, answer }) => (
              <div key={question}><dt>{question}</dt><dd>{answer}</dd></div>
            ))}</dl>
          </section>
          <section className="reading-column">
            <h2>Visit NIVAS in Bistupur</h2>
            <Address /><p>Open daily from {siteConfig.hours.opens} to {siteConfig.hours.closes}.</p>
            <div className="collection-links">
              <ContactLink className="button wine" to="whatsapp">WhatsApp the showroom</ContactLink>
              <ContactLink className="ink-link" to="phone">Call {siteConfig.displayPhone}</ContactLink>
              <ContactLink className="ink-link" to="maps">Get directions</ContactLink>
            </div>
          </section>
          <section className="reading-column">
            <h2>Explore further</h2>
            <div className="collection-links">
              {localPages.filter(other => page.related.includes(other.id)).map(other => <Link className="ink-link" key={other.slug} href={"/" + other.slug}>{other.name} in Jamshedpur</Link>)}
              {article && <Link className="ink-link" href={storyPath(article)}>{article.title}</Link>}
            </div>
          </section>
        </div>
      </article>
    </main>
  );
}
