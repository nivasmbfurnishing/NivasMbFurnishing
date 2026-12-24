"use client";

import { useState } from "react";
import { Pause, Play } from "lucide-react";
import { useReducedMotion } from "@/components/useReducedMotion";
import Image from "next/image";
import { brands } from "@/data/brands";
import { Arrows } from "@/components/ui/Arrows";
import { useLoop } from "@/components/ui/useLoop";

export function BrandsCarousel() {
  const [paused, setPaused] = useState(false);
  const reduced = useReducedMotion();
  const { track, move } = useLoop(42, paused);
  return (
    <section id="brands" data-nav="collections" className="brands space" aria-label="Brands at NIVAS" aria-roledescription="carousel">
      <div className="wrap brand-heading">
        <div>
          <p className="eyebrow">Brands at NIVAS</p>
          <h2>Exceptional Brands. <em>One Destination.</em></h2>
        </div>
        <div className="brand-controls">
          <Arrows label="brand" move={move} />
          {!reduced && <button type="button" className="circle" aria-label={paused ? "Resume brand carousel" : "Pause brand carousel"}
            onClick={() => setPaused(value => !value)}>{paused ? <Play /> : <Pause />}</button>}
        </div>
      </div>
      <div className="brand-track loop" ref={track}>
        {[-1, 0, 1].map((copy) => (
          <ul key={copy} aria-hidden={copy !== 0}>
            {brands.map(({ id, name }) => (
              <li key={id} className={id}>
                <div><Image src={"/partners/logos/" + id + ".png"} alt={name} fill draggable={false} unoptimized /></div>
              </li>
            ))}
          </ul>
        ))}
      </div>
      <p className="wrap brand-foot">For current collections and availability, <a href="#contact">contact our showroom</a>.</p>
    </section>
  );
}
