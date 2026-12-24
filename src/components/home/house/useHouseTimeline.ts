import { useEffect, useRef, useState, type RefObject } from "react";
import { gsap } from "gsap";
import { chapters } from "./chapters";
import type { curtain } from "./curtain";
import s from "./house.module.css";

const full = "inset(0% 0% 0% 0%)";
const cuts = [0, 36, 58, 81, 100];

export function useHouseTimeline(root: RefObject<HTMLElement | null>) {
  const [active, setActive] = useState(0);
  const jump = useRef<(index: number) => void>(() => {});

  useEffect(() => {
    const section = root.current!;
    const media = gsap.matchMedia();
    let disposed = false;
    import("gsap/ScrollTrigger").then(({ ScrollTrigger }) => {
      if (disposed) return;
      gsap.registerPlugin(ScrollTrigger);
      media.add({
        enabled: "(prefers-reduced-motion: no-preference) and (min-height: 600px) and (min-width: 350px)",
        portrait: "(max-aspect-ratio: 1/1), (max-width: 760px)",
      }, context => {
        if (!context.conditions?.enabled) return;
        const portrait = context.conditions.portrait;
        section.dataset.motion = "true";
        const find = (cls: string) => section.querySelector<HTMLElement>("." + cls)!;
        const stage = find(s.stage);
        const intro = find(s.intro);
        const nav = find(s.navigation);
        const rooms = Array.from(section.querySelectorAll<HTMLElement>("article"));
        const photos = rooms.map(room => room.querySelector<HTMLElement>("." + s.photo)!);
        const copies = rooms.map(room => room.querySelector<HTMLElement>("." + s.copy)!);
        const crops = rooms.map(room => room.querySelector<HTMLElement>("." + s.crop)!);
        const fabric = find(s.cloth);
        let cloth: ReturnType<typeof curtain> | undefined;
        let cancelled = false;
        const approach = new IntersectionObserver(([entry]) => {
          if (!entry.isIntersecting) return;
          approach.disconnect();
          section.dataset.near = "true";
          void import("./curtain").then(module => {
            if (cancelled) return;
            cloth = module.curtain(fabric);
            sync();
          }).catch(() => { /* CSS panels remain usable without WebGL. */ });
        }, { rootMargin: "100% 0px" });
        approach.observe(section);
        const state = { opening: 0 };
        const frame = portrait ? "inset(6% 19% 51% 14%)" : "inset(9% 12% 19% 52%)";
        const below = portrait ? "inset(49% 19% 51% 14%)" : "inset(81% 12% 19% 52%)";
        const top = () => parseFloat(getComputedStyle(stage).top);
        let last = -1, previousPhase = "";
        function sync() {
          const t = film.time();
          if (cloth) cloth.update(state.opening, t < 41);
          else fabric.style.setProperty("--pull", String(state.opening ** 2 * (3 - 2 * state.opening)));
          const index = t < cuts[1] ? 0 : t < cuts[2] ? 1 : t < cuts[3] ? 2 : 3;
          const phase = t < 10 ? "intro" : t < 18 ? "opening" : String(index);
          if (phase !== previousPhase) {
            previousPhase = phase;
            intro.inert = phase !== "intro";
            nav.inert = t < 18;
            rooms.forEach((room, i) => { room.inert = phase !== String(i); });
            section.dataset.phase = phase;
          }
          if (index !== last) {
            last = index;
            setActive(index);
          }
          nav.style.setProperty("--read", String((t - cuts[index]) / (cuts[index+1] - cuts[index])));
        }
        const film = gsap.timeline({
          defaults: { ease: "power2.inOut" },
          paused: true,
        });
        film.to(state, { opening: 1, duration: 20, ease: "none" }, 2)
          .to(intro, { autoAlpha: 0, y: -24, duration: 7 }, 1)
          .to(crops[0], { scale: 1.085, duration: 39, ease: "none" }, 0)
          .fromTo(photos[0], { backgroundColor: "#342315" }, { backgroundColor: "#ba996b", duration: 18 }, 3)
          .fromTo(crops[0], { opacity: .48 }, { opacity: 1, duration: 18 }, 3)
          .fromTo(nav, { autoAlpha: 0, y: 12 }, { autoAlpha: 1, y: 0, duration: 5 }, 16);

        // The passing sheer covers the edge of the bedroom reveal.
        film.fromTo(photos[1], { clipPath: "inset(0% 0% 0% 100%)" }, { clipPath: full, duration: 10 }, 31)
          .fromTo(find(s.wipe), { left: "100%" }, { left: "0%", duration: 10 }, 31)
          .fromTo(find(s.wipe), { autoAlpha: 0 }, { autoAlpha: 1, duration: 2 }, 31)
          .to(find(s.wipe), { autoAlpha: 0, duration: 2 }, 39)
          .set(rooms[0], { visibility: "hidden" }, 41)
          .fromTo(crops[1], { scale: 1.05 }, { scale: 1, duration: 22, ease: "none" }, 31);

        // A shared aperture contracts around the bed, turns into the dining
        // portrait, then grows back to the full width of the living room.
        film.to(photos[1], { clipPath: frame, duration: 9 }, 51)
          .fromTo(photos[2], { clipPath: below }, { clipPath: frame, duration: 7 }, 56)
          .set(rooms[1], { visibility: "hidden" }, 63)
          .fromTo(crops[2], { scale: 1.1, xPercent: -3 }, { scale: 1, xPercent: 0, duration: 25, ease: "none" }, 56)
          .to(photos[2], { clipPath: full, duration: 10 }, 74)
          .fromTo(photos[3], { clipPath: "inset(0% 100% 0% 0%)" }, { clipPath: full, duration: 8 }, 79)
          .set(rooms[2], { visibility: "hidden" }, 87)
          .fromTo(crops[3], { scale: 1.06 }, { scale: 1, duration: 21, ease: "none" }, 79);

        [find(s.plate), find(s.napkin)].forEach((node, i) => {
          film.fromTo(node, { autoAlpha: 0, yPercent: i ? -35 : 38 },
            { autoAlpha: 1, yPercent: 0, duration: 6 }, 59 + i)
            .to(node, { yPercent: i ? 6 : -9, duration: 8, ease: "none" }, 65 + i)
            .to(node, { autoAlpha: 0, yPercent: i ? -25 : 30, duration: 4 }, 73 + i);
        });
        copies.forEach((copy, i) => {
          const at = [16, 38, 59, 84][i];
          const lines = copy.querySelectorAll("h3 > span > *");
          film.fromTo(copy, { autoAlpha: 0 }, { autoAlpha: 1, duration: 4 }, at)
            .fromTo(lines, { yPercent: 110 }, { yPercent: 0, duration: 4, stagger: .6, ease: "power3.out" }, at);
          if (i < 3) film.to(copy, { autoAlpha: 0, y: -15, duration: 4 }, [29, 49, 73][i]);
        });
        film.fromTo(section.querySelectorAll("." + s.spot), { autoAlpha: 0 }, { autoAlpha: 1, duration: 3 }, 40)
          .to(section.querySelectorAll("." + s.spot), { autoAlpha: 0, duration: 2 }, 49);
        film.eventCallback("onUpdate", sync);
        const trigger = ScrollTrigger.create({
          trigger: section, animation: film, scrub: .23,
          start: () => "top " + top() + "px",
          end: () => "+=" + (section.offsetHeight - stage.offsetHeight),
          onToggle: self => section.toggleAttribute("data-pinned", self.isActive),
          onRefresh: self => section.toggleAttribute("data-pinned", self.isActive),
        });
        sync();
        jump.current = index => {
          if (index >= chapters.length) {
            document.getElementById("collections")?.scrollIntoView({ behavior: "smooth" });
            return;
          }
          const progress = index < 0 ? 0 : chapters[index].stop / 100;
          window.scrollTo({ top: trigger.start + progress * (trigger.end - trigger.start), behavior: "smooth" });
        };
        return () => {
          jump.current = () => {};
          cancelled = true;
          approach.disconnect();
          cloth?.destroy();
          delete section.dataset.near;
          fabric.style.removeProperty("--pull");
          [intro, nav, ...rooms].forEach(el => { el.inert = false; });
          delete section.dataset.motion;
          delete section.dataset.phase;
          delete section.dataset.pinned;
        };
      });
    });
    return () => { disposed = true; media.revert(); };
  }, [root]);

  return { active, go: (index: number) => jump.current(index) };
}
