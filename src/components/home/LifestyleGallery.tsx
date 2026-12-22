"use client";

import { motion } from "framer-motion";
import { ArrowUpRight } from "lucide-react";
import { collections, rooms } from "@/data/collections";
import { useReducedMotion } from "@/components/useReducedMotion";
import { useSwipe } from "@/components/ui/useSwipe";
import { useScrollSequence } from "@/components/ui/useScrollSequence";
import { SequencePhotos } from "@/components/ui/SequencePhotos";

const scenes = [rooms[3], rooms[1], rooms[2], rooms[0]];

export function LifestyleGallery() {
  const { root, index, choose } = useScrollSequence(scenes.length);
  const reduced = useReducedMotion();
  const room = scenes[index];
  const swipe = useSwipe((step) => choose(index + step));

  return (
    <section ref={root} id="gallery" data-nav="collections" className="sequence" aria-label="Room inspiration">
      {scenes.map(({ id }, i) => <span key={id} aria-hidden="true" className="step-target" style={{ top: "calc(var(--step) * " + i + ")" }} />)}
      <div className="rooms sequence-frame" {...swipe}>
        <SequencePhotos photos={scenes} index={index} wide />
        <div className="wrap">
          <p className="eyebrow">Interior inspiration</p>
          <h2>Every Space,<br /><em>A Story.</em></h2>
          <a className="ink-link" href={collections.find(item => item.id === room.category)?.href ?? "/collections"}>
            <span key={room.id}>{room.link}</span> <ArrowUpRight />
          </a>
          <div className="room-options">
            {scenes.map(({ name, id }, i) => (
              <button key={id} aria-pressed={i === index} onClick={() => choose(i)}>
                <span>0{i + 1}</span>{name}
                {i === index && <motion.i layoutId="room" transition={{ duration: reduced ? 0 : 0.42 }} />}
              </button>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
