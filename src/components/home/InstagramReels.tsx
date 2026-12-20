"use client";

import { useState } from "react";
import { ArrowUpRight, Play } from "lucide-react";
import Image from "next/image";
import dynamic from "next/dynamic";
import { reels } from "@/data/reels";
import { ContactLink } from "@/components/ui/ContactLink";
import { Arrows } from "@/components/ui/Arrows";
import { InstagramIcon } from "@/components/ui/Social";
import { useLoop } from "@/components/ui/useLoop";

const ReelViewer = dynamic(() => import("./ReelViewer"), { ssr: false });

export function InstagramReels() {
  const [selected, setSelected] = useState<number | null>(null);
  const { track, move } = useLoop(48, selected !== null);

  if (!reels.length) return null;
  return (
    <section className="reels space" data-nav="collections" id="reels" aria-label="Instagram reels" aria-roledescription="carousel">
      <div className="wrap reels-heading">
        <div>
          <ContactLink to="instagram" className="profile">
            <span><Image src="/brand/nivas-logo.webp" width={48} height={48} alt="" unoptimized /></span>
            @nivas.mbfurnishing <ArrowUpRight />
          </ContactLink>
          <h2>Inside the World <em className="whitespace-nowrap">of NIVAS.</em></h2>
        </div>
        {reels.length > 1 && <Arrows label="reel preview" move={move} />}
      </div>
      <div className="reel-track loop" ref={track}>
        {[-1, 0, 1].map((copy) => (
          <div className="reel-run" aria-hidden={copy !== 0} key={copy}>
            {reels.map(({ title, poster, seconds }, i) => (
              <button key={poster} type="button" className="reel" aria-label={"Play " + title}
                tabIndex={copy === 0 ? 0 : -1} aria-haspopup="dialog"
                onClick={(e) => { if (copy === 0) e.currentTarget.focus({ preventScroll: true }); setSelected(i); }}>
                <span className="reel-photo">
                  <Image src={poster} alt="" fill draggable={false} unoptimized />
                  <span className="reel-time">0:{String(seconds).padStart(2, "0")}</span>
                  <span className="reel-play"><Play fill="currentColor" /></span>
                  <span className="reel-title">{title}</span>
                </span>
              </button>
            ))}
          </div>
        ))}
      </div>
      <div className="follow">
        <ContactLink to="instagram" className="ink-link"><InstagramIcon /> Follow Our World on Instagram <ArrowUpRight /></ContactLink>
      </div>
      {selected !== null && <ReelViewer initial={selected} close={() => setSelected(null)} />}
    </section>
  );
}
