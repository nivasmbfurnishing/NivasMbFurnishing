import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { formatDate, stats, stories, storyPath, storyTitle, type Story } from "@/data/journal";

export function StoryPreview({ story, lead = false, index = false }: { story: Story; lead?: boolean; index?: boolean }) {
  const Heading = index ? "h2" : "h3";
  return (
    <Link className="story-preview" href={storyPath(story)} aria-label={storyTitle(story)}>
      <div className="story-cover">
        <Image src={"/images/" + story.cover.id + ".webp"} alt={story.cover.alt} fill
          sizes="(max-width:720px) 90vw, (max-width:1850px) 49vw, 940px" loading={lead ? "eager" : "lazy"} />
        <span><ArrowUpRight /></span>
      </div>
      <div className="story-meta">
        <span>{story.category}</span> <i /> {stats(story).minutes} min read
      </div>
      <Heading>{story.title}</Heading>
      <p>{story.subtitle}</p>
    </Link>
  );
}

export function JournalSpread({ index = false }: { index?: boolean }) {
  const entries = index ? stories : stories.slice(0, 2);
  return (
    <section className={"journal-spread wrap space" + (index ? " journal-index" : "")} data-nav="journal" id="journal">
      <div className="spread-heading">
        {index ? (
          <>
            <h1>The NIVAS <em>Journal</em></h1>
            <p>Stories for Beautiful Living.</p>
          </>
        ) : (
          <>
            <div>
              <p className="eyebrow">The NIVAS Journal</p>
              <h2>Stories for <em>Beautiful Living.</em></h2>
            </div>
            <Link href="/journal" className="ink-link">Explore the Journal <ArrowUpRight /></Link>
          </>
        )}
      </div>
      <div className="journal-stories">
        {entries.map((story, i) => (
          <article key={story.slug}>
            <StoryPreview story={story} lead={index && i === 0} index={index} />
            {index && <time dateTime={story.published}>{formatDate(story.published)}</time>}
          </article>
        ))}
      </div>
    </section>
  );
}
