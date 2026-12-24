"use client";

import { useEffect, useLayoutEffect, useRef, useState } from "react";
import { ArrowLeft, ArrowRight, ArrowUpRight, MoveHorizontal, Pause, Play } from "lucide-react";
import { reels } from "@/data/reels";
import { ContactLink } from "@/components/ui/ContactLink";
import { InstagramIcon } from "@/components/ui/Social";
import "./film/journal.css";
import { mountJournal } from "./film/gallery";
import dynamic from "next/dynamic";
import type { Selection } from "./ReelViewer";

const ReelViewer = dynamic(() => import("./ReelViewer"));

export function InstagramReels() {
  const root = useRef<HTMLElement>(null);
  const gallery = useRef<ReturnType<typeof mountJournal> | null>(null);
  const wasViewing = useRef(false);
  const [active, setActive] = useState(0);
  const [selected, setSelected] = useState<Selection | null>(null);
  const [paused, setPaused] = useState(false);
  const [blocked, setBlocked] = useState(false);
  const reel = reels[active];
  const number = String(active + 1).padStart(2, "0");
  const showPlay = paused || blocked;

  useEffect(() => {
    const instance = mountJournal(root.current!, setActive, setBlocked, setPaused);
    gallery.current = instance;
    return () => { instance.destroy(); gallery.current = null; };
  }, []);

  useLayoutEffect(() => {
    // The viewer copies its final timestamp back on unmount. Start the
    // gallery clock afterwards so it doesn't count that seek as playback.
    if (wasViewing.current && !selected) gallery.current?.resume();
    wasViewing.current = Boolean(selected);
  }, [selected]);

  function view(index: number) {
    const card = root.current!.querySelectorAll<HTMLButtonElement>(".film-card")[index];
    const bounds = card.getBoundingClientRect();
    const video = card.querySelector("video")!;
    gallery.current?.view(index);
    setSelected({ index, video, bounds });
  }

  return (
    <section ref={root} className="film-journal" style={{ backgroundColor: reel.tone ?? "#f5efe5" }}
      data-nav="reels" id="reels" aria-labelledby="film-title" aria-roledescription="carousel"
      onKeyDown={e => {
        if (e.altKey || e.ctrlKey || e.metaKey || (e.key !== "ArrowRight" && e.key !== "ArrowLeft")) return;
        e.preventDefault();
        const step = e.key === "ArrowRight" ? 1 : -1;
        if (selected) view((selected.index + step + reels.length) % reels.length);
        else gallery.current?.move(step);
      }}>
      <header className="film-heading">
        <span className="film-mark" aria-hidden="true" />
        <p className="film-kicker">The NIVAS Film Journal</p>
        <h2 id="film-title"><span>Stories in</span>{" "}<em>Motion.</em></h2>
        <p className="film-deck">A glimpse into the textures, details and moments that make a house a home.</p>
      </header>
      <div className="film-stage">
        {reels.map(({ id, title, seconds }, i) => (
          <button key={id} type="button" className="film-card" aria-label={"View " + title}
            tabIndex={i === active ? 0 : -1} aria-haspopup="dialog" onClick={() => view(i)}
            onPointerEnter={() => void import("./ReelViewer")} onFocus={() => void import("./ReelViewer")}
            aria-current={i === active ? "true" : undefined}>
            <video muted playsInline loop preload="none" poster={i === 0 ? reels[0].poster : undefined} aria-hidden="true" disablePictureInPicture />
            <span aria-hidden="true">00:{String(seconds).padStart(2, "0")}</span>
          </button>
        ))}
        <div className="film-cursor" aria-hidden="true">
          <span>Drag <MoveHorizontal /></span><span>View <ArrowUpRight /></span>
        </div>
      </div>
      <div className="film-footer">
        <div className="film-caption" aria-live={paused ? "polite" : "off"} aria-atomic="true">
          <div key={reel.id}>
            <p className="film-kicker">{number} <span aria-hidden="true">—</span> {reel.edit}</p>
            <h3>{reel.title}</h3>
          </div>
          <a href={reel.href} className="ink-link">{reel.action} <ArrowUpRight /></a>
        </div>
        <div className="film-nav" role="group" aria-label="Film controls">
          <button className="circle" type="button" aria-label="Previous film" onClick={() => gallery.current?.move(-1)}><ArrowLeft /></button>
          <span className="film-count"><span key={number}>{number}</span></span>
          <span className="film-progress" aria-hidden="true"><i /></span>
          <span>{String(reels.length).padStart(2, "0")}</span>
          <button className="circle" type="button" aria-label="Next film" onClick={() => gallery.current?.move(1)}><ArrowRight /></button>
          <button className="circle film-toggle" type="button" aria-label={showPlay ? "Play silent films" : "Pause films and automatic navigation"}
            onClick={() => gallery.current?.pause(!showPlay)}>{showPlay ? <Play /> : <Pause />}</button>
        </div>
        {blocked && <p role="status">Press play to start the silent films.</p>}
      </div>
      <ContactLink to="instagram" className="ink-link film-social"><InstagramIcon /> Discover More on Instagram <ArrowUpRight /></ContactLink>
      {selected && <ReelViewer selected={selected} move={step => view((selected.index + step + reels.length) % reels.length)}
        close={() => setSelected(null)} />}
    </section>
  );
}
