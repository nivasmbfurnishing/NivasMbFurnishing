"use client";

import { type ReactNode, useLayoutEffect, useRef } from "react";
import { motion, useMotionValue, useSpring, useTransform } from "framer-motion";
import { useReducedMotion } from "./useReducedMotion";
import { gsap } from "gsap";
import Image from "next/image";
import { SnowfallCanvas } from "./SnowfallCanvas";

function useIntroduction() {
  const stage = useRef<HTMLElement>(null);

  useLayoutEffect(() => {
    const root = stage.current!;
    const intro = root.querySelector<HTMLElement>(".intro")!;
    const photo = root.querySelector<HTMLImageElement>(".interior")!;
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)");
    if (getComputedStyle(intro).visibility === "hidden") return;
    if (reduced.matches) {
      // Keep the static intro dismissed even if motion is re-enabled later.
      const hide = () => { intro.hidden = true; };
      const timeout = window.setTimeout(hide, 550);
      reduced.addEventListener("change", hide);
      root.addEventListener("focusin", hide);
      return () => {
        clearTimeout(timeout);
        reduced.removeEventListener("change", hide);
        root.removeEventListener("focusin", hide);
      };
    }

    let ready = false;
    let cancelled = false;
    let sequence: gsap.core.Timeline;
    const context = gsap.context(() => {
      sequence = gsap.timeline({ defaults: { ease: "power3.out" } })
        .fromTo(".sunrise", { clipPath: "circle(0% at 50% 44%)" },
          { clipPath: "circle(46% at 50% 44%)", duration: 0.7, ease: "power2.inOut" }, 0.4)
        .fromTo(".wordmark", { opacity: 0, y: 7, filter: "blur(6px)" },
          { opacity: 1, y: 0, filter: "blur(0px)", duration: 0.6 }, 1.1)
        .to(".prelude", { opacity: 1, duration: 0.3 }, 1.7)
        .from(".thread i", { scaleX: 0, duration: 0.5, ease: "sine.inOut" }, 1.7)
        .call(() => { if (!ready) sequence.pause(); }, [], 2.2)
        .to(".lockup", { opacity: 0, scale: 1.12, filter: "blur(5px)", duration: 0.38 }, 2.2)
        .to(intro, { autoAlpha: 0, duration: 0.5, ease: "power2.inOut" }, 2.2)
        .fromTo(".environment", {
          clipPath: "circle(0% at 50% 50%)", scale: 1.05,
        }, {
          clipPath: "circle(75% at 50% 50%)", scale: 1, duration: 1.1, ease: "power2.inOut",
        }, 2.06)
        .from(".brand", { opacity: 0, y: 10, duration: 0.65 }, 2.6)
        .fromTo(".gift",
          { opacity: 0, filter: "brightness(1.55)", yPercent: 2 },
          { opacity: 1, filter: "brightness(1)", yPercent: 0, duration: 0.8, stagger: 0.13 },
          2.58)
        .fromTo(".opening", { clipPath: "inset(0 0 100% 0)", yPercent: 28 },
          { clipPath: "inset(0 0 0% 0)", yPercent: 0, duration: 0.7 }, 2.76)
        .from(".announcement span", {
          opacity: 0, yPercent: 28, rotation: 3, filter: "blur(5px)",
          transformOrigin: "left bottom", duration: 0.85, stagger: 0.12,
        }, 2.97)
        .from(".promise", { opacity: 0, y: 9, duration: 0.6 }, 3.35)
        .from(".greeting > *", { opacity: 0, y: 8, duration: 0.55, stagger: 0.08 }, 3.48)
        .from(".sale", { yPercent: -105, duration: 0.8, ease: "back.out(1.2)" }, 3.55)
        .from(".action", { opacity: 0, y: 12, duration: 0.55 }, 3.8)
        .set(".brand, .opening, .announcement span, .promise, .greeting > *, .action, .environment, .sale, .gift", { clearProps: "filter,clipPath,transform,opacity" });
    }, root);

    // Only hold the last frame of the introduction if the room is still decoding.
    function release() {
      if (cancelled) return;
      ready = true;
      if (sequence.paused()) sequence.play();
    }
    const deadline = window.setTimeout(release, 3000);
    const images = [photo, ...root.querySelectorAll<HTMLImageElement>(".brand img")];
    Promise.allSettled([...images.map((image) => image.decode()), document.fonts.ready]).then(release);

    function finish() {
      ready = true;
      sequence.progress(1);
    }
    reduced.addEventListener("change", finish);
    root.addEventListener("focusin", finish, { once: true });
    return () => {
      cancelled = true;
      clearTimeout(deadline);
      reduced.removeEventListener("change", finish);
      root.removeEventListener("focusin", finish);
      context.revert();
    };
  }, []);
  return stage;
}

export function ChristmasStage({ children }: { children: ReactNode }) {
  const stage = useIntroduction();
  const reduced = useReducedMotion();
  const pointerX = useMotionValue(0);
  const pointerY = useMotionValue(0);
  const settings = { stiffness: 55, damping: 19 };
  const x = useSpring(pointerX, settings);
  const y = useSpring(pointerY, settings);
  const glowX = useTransform(x, [-1, 1], ["-45vw", "45vw"]);
  const glowY = useTransform(y, [-1, 1], ["-45vh", "45vh"]);
  const roomX = useTransform(x, [-1, 1], [5, -5]);
  const roomY = useTransform(y, [-1, 1], [3, -3]);
  const foreground = useTransform(x, [-1, 1], [2, -2]);
  const drift = useTransform(x, [-1, 1], [16, -16]);

  return (
    <main
      ref={stage}
      className="stage"
      onPointerMove={(event) => {
        if (reduced || event.pointerType !== "mouse") return;
        pointerX.set(2 * event.clientX / window.innerWidth - 1);
        pointerY.set(2 * event.clientY / window.innerHeight - 1);
      }}
      onPointerLeave={() => { pointerX.set(0); pointerY.set(0); }}
    >
      <div className="environment">
        <motion.div className="room" style={{ x: roomX, y: roomY }}>
          <picture className="absolute inset-0">
            <source media="(aspect-ratio < 11/20)" srcSet="/images/portrait.webp" />
            <source media="(max-aspect-ratio: 1/1)" srcSet="/images/tablet.webp" />
            <Image
              className="interior"
              src="/images/salon.webp"
              alt="A Christmas tree lit with golden lights, wrapped gifts, and velvet furnishings beside a snowy window."
              fill unoptimized loading="eager" fetchPriority="high"
            />
          </picture>
          <motion.div
            aria-hidden="true"
            className="ornament detail"
            animate={reduced ? { rotate: 0 } : { rotate: [-1.6, 1.6, -1.6] }}
            transition={reduced ? { duration: 0 } : { duration: 6, repeat: Infinity, ease: "easeInOut" }}
          />
          <div className="detail cane" aria-hidden="true" />
          <motion.div className="absolute inset-0" style={{ x: foreground }} aria-hidden="true">
            {["left", "center", "right"].map((position, i) => (
              <div key={position} className={`gift gift-${position}`}>
                <motion.div
                  className="detail"
                  animate={reduced ? { scale: 1 } : { scale: [1, 1.012, 1] }}
                  transition={reduced ? { duration: 0 } : { duration: 7 + i, repeat: Infinity, ease: "easeInOut" }}
                />
              </div>
            ))}
          </motion.div>
          <div className="tree" aria-hidden="true">
            <i className="star" />
            {lights.map(([left, top], i) => (
              <i key={i} style={{
                left: `${left}%`, top: `${top}%`,
                animationDelay: `-${i * 1.41}s`, animationDuration: `${2.4 + i % 4}s`,
              }} />
            ))}
          </div>
        </motion.div>
        <div className="velvet" />
        <motion.div className="glow" style={{ x: glowX, y: glowY }} />
      </div>
      {children}
      <motion.div className="weather" style={{ x: drift }}>
        <SnowfallCanvas />
      </motion.div>
    </main>
  );
}

// Bulb centres in the salon photo. Each crop aligns its .tree box to these points.
const lights = [
  [53.1, 10.9], [36.1, 20], [53.3, 22.9], [41.6, 32.7], [58.7, 34.7],
  [28.5, 40.3], [44.8, 44.7], [71.9, 47.1], [33.5, 57.2], [68.4, 58.3],
  [55.9, 62.8], [77.4, 68.9], [40.1, 71.9], [19.9, 73.5], [50.9, 74.6],
  [62.2, 75.1], [27.8, 83.3], [14.6, 87.7], [68.7, 90.3], [26.3, 95], [53.9, 97],
];
