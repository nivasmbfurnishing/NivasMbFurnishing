"use client";

import { useEffect, useRef, useState } from "react";
import Image from "next/image";
import { ArrowRight, ArrowUpRight, Pause, Play } from "lucide-react";
import { motion, useInView } from "framer-motion";
import { rooms } from "@/data/collections";
import { useReducedMotion } from "@/components/useReducedMotion";
import { Arrows } from "@/components/ui/Arrows";
import { useDecodedSlide } from "@/components/ui/useDecodedSlide";

const slides = rooms.slice(0, 3);
const slideDuration = 5500;

export function Hero() {
  const hero = useRef<HTMLElement>(null);
  const inView = useInView(hero, { amount: 0.3 });
  const [index, setIndex] = useState(0);
  const { stack, current: slide } = useDecodedSlide(index);
  const [prepared, setPrepared] = useState([0]);
  function prepare(next: number) {
    setPrepared(ids => ids.includes(next) ? ids : [...ids, next]);
  }
  const [paused, setPaused] = useState(false);
  const reduced = useReducedMotion();
  const rotate = inView && !reduced && !paused;
  const move = (delta: number) => {
    const next = (index + delta + slides.length) % slides.length;
    prepare(next);
    setIndex(next);
  };

  useEffect(() => {
    if (!rotate) return;
    let timer: number, warmup: number;
    const next = (index + 1) % slides.length;
    function schedule() {
      window.clearTimeout(timer);
      window.clearTimeout(warmup);
      if (!document.hidden) {
        // Give the first frame priority, then decode only the upcoming slide.
        warmup = window.setTimeout(() => prepare(next), slideDuration - 2000);
        timer = window.setTimeout(() => { prepare(next); setIndex(next); }, slideDuration);
      }
    }
    schedule();
    document.addEventListener("visibilitychange", schedule);
    return () => {
      window.clearTimeout(timer);
      window.clearTimeout(warmup);
      document.removeEventListener("visibilitychange", schedule);
    };
  }, [rotate, index]);

  return (
    <section ref={hero} id="home" className="hero" data-nav="home" aria-label="NIVAS interiors" aria-roledescription="carousel">
      <div className="hero-view">
        <div className="camera" ref={stack}>
          {slides.map(({ id, alt }, i) => (
            <picture key={id} data-current={slide === i}>
              {i === 0 && <source media="(max-aspect-ratio: 4/5)" srcSet="/images/living-mobile.webp" />}
              {prepared.includes(i) && <Image src={"/images/" + id + ".webp"} alt={alt} aria-hidden={slide !== i} fill unoptimized
                loading={i === 0 ? "eager" : "lazy"} fetchPriority={i === 0 ? "high" : "low"} />}
            </picture>
          ))}
        </div>
      </div>
      <div className="hero-copy">
        <h1 className="eyebrow hero-kicker">Home Furnishing Store in Bistupur, Jamshedpur</h1>
        <p className="hero-title">
          <span><span>The Art of</span></span>{" "}
          <span><em>Beautiful Living.</em></span>
        </p>
        <p className="hero-intro">Thoughtfully curated furnishings, timeless textures and exquisite details that turn everyday spaces into extraordinary homes.</p>
        <div className="actions">
          <motion.a className="button" href="#collections" whileTap={reduced ? undefined : { scale: 0.98 }}>
            Explore Our Collections <ArrowRight />
          </motion.a>
          <a className="ink-link" href="#showroom">Visit Our Showroom <ArrowUpRight /></a>
        </div>
      </div>
      <div className="hero-foot">
        <div className="hero-slider">
          <span className="sr-only" aria-live={rotate ? "off" : "polite"}>{slides[slide].name}, {slide + 1} of {slides.length}</span>
          <div className="counter" aria-hidden="true">
            0{slide + 1}
            <span><motion.i initial={false} animate={{ x: slide * 100 + "%" }} transition={{ duration: reduced ? 0 : 0.5 }} /></span>
            0{slides.length}
          </div>
          {!reduced && (
            <button type="button" className="hero-playback" aria-label={paused ? "Play slideshow" : "Pause slideshow"}
              onClick={() => setPaused((value) => !value)}>
              {paused ? <Play /> : <Pause />}
            </button>
          )}
          <Arrows label="interior" move={move} />
        </div>
      </div>
    </section>
  );
}
