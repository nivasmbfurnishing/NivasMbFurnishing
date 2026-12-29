import type { Metadata } from "next";
import Link from "next/link";
import Image from "next/image";
import { ArrowUpRight, MapPin, Phone } from "lucide-react";
import { localPages } from "@/content/local-pages";
import { studies, visits } from "@/content/collection-studies";
import { collections, collectionImage } from "@/data/collections";
import { brands } from "@/data/brands";
import { stories, storyPath } from "@/data/journal";
import { siteConfig } from "@/config/site-config";
import { breadcrumbs } from "@/lib/structured-data";
import { Address } from "@/components/ui/Brand";
import { ContactLink } from "@/components/ui/ContactLink";
import { WhatsAppIcon } from "@/components/ui/Social";
import { Gallery } from "./Gallery";

function getCollection(id: string) {
  const page = localPages.find(page => page.id === id);
  const item = collections.find(item => item.id === id);
  const study = studies[id];
  if (!page || !item || !study) throw new Error("Missing collection: " + id);
  const hero = study.hero ? { url: "/images/" + study.hero.image + ".webp", alt: study.hero.alt }
    : { url: collectionImage(item), alt: item.alt };
  return { page, item, study, hero };
}

export function collectionMetadata(id: string): Metadata {
  const { page, item, hero } = getCollection(id);
  const title = page.seoTitle ?? `${page.name} in Bistupur, Jamshedpur | NIVAS`;
  const description = page.seoDescription ?? page.intro;
  const images = [hero];
  return {
    title, description, alternates: { canonical: item.href },
    openGraph: { title, description, url: item.href, images, type: "website", siteName: siteConfig.brandName, locale: "en_IN" },
    twitter: { card: "summary_large_image", title, description, images },
  };
}

export function LocalCollection({ id }: { id: string }) {
  const { page, item, study, hero } = getCollection(id);
  const article = stories.find(story => story.slug === page.journal);
  const guide = stories.find(story => story.guide?.id === id);
  const related = collections.filter(other => page.related.includes(other.id));
  const url = siteConfig.siteUrl + item.href;
  const trail = breadcrumbs([{ name: "Collections", path: "/collections" }, { name: item.label, path: item.href }]);
  const schema = {
    "@context": "https://schema.org", "@type": "CollectionPage", url,
    name: page.h1Lead && page.h1Accent ? `${page.h1Lead} ${page.h1Accent}` : `${page.name} in Bistupur, Jamshedpur`,
    description: page.seoDescription ?? page.intro,
    isPartOf: { "@id": siteConfig.siteUrl + "/#website" },
    image: siteConfig.siteUrl + hero.url,
    mainEntity: { "@type": "ItemList", itemListElement: study.styles.map((style, i) => ({
      "@type": "ListItem", position: i + 1, name: style.title, image: siteConfig.siteUrl + "/images/" + style.image + ".webp",
    })) },
  };
  const message = "Hello NIVAS, I’m interested in " + study.interest + ". Could you share the current options? " + url;
  const feature = id === "wallpapers" ? "The Sabyasachi Designer Collection" :
    id === "flooring" ? "Exploring Lamiwood" : id === "decor" ? "Inside the showroom" : "What to compare";

  return (
    <main id="main" className="catalogue-page" data-category={id}>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify([schema, trail]).replace(/</g, "\\u003c") }} />
      <header className="catalogue-hero">
        <Image src={hero.url} alt={hero.alt} fill
          sizes={study.hero ? "(max-width: 720px) max(100vw, 138svh), max(100vw, 163svh)" : "max(100vw, 71svh)"}
          loading="eager" fetchPriority="high" />
        <div className="wrap">
          <nav aria-label="Breadcrumb"><Link href="/">Home</Link> / <Link href="/collections">Collections</Link> / <span aria-current="page">{item.label}</span></nav>
          <h1>{page.h1Lead ?? page.name} <em>{page.h1Accent ?? "in Jamshedpur"}</em></h1>
          <a className="ink-link" href="#visit">Visit the showroom <ArrowUpRight /></a>
        </div>
      </header>
      <div className="catalogue-intro wrap">
        <h2><em>{study.headline}</em></h2>
        <p className="prose">{page.intro}</p>
      </div>
      <section className="wrap">
        <h2 className="eyebrow">{study.focus}</h2>
        <Gallery styles={study.styles} />
        {page.seoCopy && (
          <div className="catalogue-seo-copy">
            {page.seoCopy.map(paragraph => <p key={paragraph}>{paragraph}</p>)}
          </div>
        )}
      </section>
      <section className="study-brands">
        <div className="wrap">
          {study.brands.length > 0 && <div className="study-logos">
            {brands.filter(brand => study.brands.includes(brand.id)).map(brand => (
              <span key={brand.id} className={brand.id}>
                <Image src={"/partners/logos/" + brand.id + ".png"} alt={brand.name} fill unoptimized />
              </span>
            ))}
          </div>}
          <div>
            <h2>{feature}</h2>
            <p className="prose">{study.note}</p>
            {id === "wallpapers" && <Link className="ink-link" href="/#showroom">Explore at our Bistupur showroom <ArrowUpRight /></Link>}
            {id === "flooring" && <a className="ink-link" href="https://www.lamiwood.in/products/">View Lamiwood finishes <ArrowUpRight /></a>}
          </div>
        </div>
      </section>
      <div className="wrap catalogue-advice">
        <div>
          {page.sections.map(({heading, text}) => <section key={heading}><h2>{heading}</h2><p>{text}</p></section>)}
          {guide && <p><Link href={storyPath(guide)} className="guide-link">{guide.title} ↗</Link></p>}
          {article && <Link className="ink-link" href={storyPath(article)}>{article.title} <ArrowUpRight /></Link>}
        </div>
        <section>
          <h2>Common questions</h2>
          <dl className="collection-faq">{page.faqs.map(({question, answer}) =>
            <div key={question}><dt>{question}</dt><dd>{answer}</dd></div>
          )}</dl>
        </section>
      </div>
      <section id="visit" className="catalogue-visit">
        <div className="visit-photo"><Image src={"/images/collections/" + study.visit + ".webp"} alt={visits[study.visit]} fill sizes="(max-width:720px) 100vw, 49vw" /></div>
        <div>
          <h2>Experience the Collection <em>in Person</em></h2>
          <Address /><p>{siteConfig.displayHours}</p>
          <div className="collection-links">
            <ContactLink className="button wine" to="whatsapp" message={message}><WhatsAppIcon /> Enquire on WhatsApp</ContactLink>
            <ContactLink className="ink-link" to="phone"><Phone />Call the showroom</ContactLink>
            <ContactLink className="ink-link" to="maps"><MapPin />Get directions</ContactLink>
          </div>
        </div>
      </section>
      <section className="wrap catalogue-related">
        <h2>Related <em>collections</em></h2>
        <div>{related.map(other => (
          <Link key={other.id} href={other.href} className="pair">
            <span><Image src={collectionImage(other)} alt={other.alt} fill sizes="auto, (max-width:720px) 88vw, 40vw" /></span>
            {other.label} <ArrowUpRight />
          </Link>
        ))}</div>
      </section>
    </main>
  );
}
