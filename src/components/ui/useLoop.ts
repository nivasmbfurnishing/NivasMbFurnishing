import { useEffect, useRef } from "react";
import { useReducedMotion } from "@/components/useReducedMotion";

// Three equal runs let native swipes and the arrow buttons cross either seam.
// Recenter only between gestures, at the identical position in the middle run.
export function useLoop(speed: number, pauseForPreview = false) {
  const track = useRef<HTMLDivElement>(null);
  const resumeAt = useRef(0);
  const reduced = useReducedMotion();

  useEffect(() => {
    const el = track.current;
    if (!el) return;
    let frame = 0;
    let width = 0;
    let last = 0;
    let remainder = 0;
    let touching = false;
    const hover = window.matchMedia("(hover: hover)");
    const measure = () => {
      const next = el.children[0].getBoundingClientRect().width;
      if (!next) return;
      el.scrollLeft = width ? (el.scrollLeft / width) * next : next;
      width = next;
    };
    const resize = new ResizeObserver(measure);
    resize.observe(el.children[0]);
    measure();

    function loop(time: number) {
      const dt = Math.min(50, time - last);
      last = time;
      if (el && width && !touching && time >= resumeAt.current) {
        const focused = pauseForPreview && el.querySelector(":focus-visible");
        const x = el.scrollLeft;
        if (!focused && (x < width * .5 || x > width * 1.5)) {
          el.scrollLeft = x < width ? x + width : x - width;
        }
        const preview = pauseForPreview && (focused || (hover.matches && el.matches(":hover")) || document.querySelector(".viewer[open]"));
        if (!reduced && !preview) {
          remainder += dt * speed / 1000;
          if (remainder >= 1) {
            el.scrollLeft += Math.floor(remainder);
            remainder %= 1;
          }
        }
      }
      frame = requestAnimationFrame(loop);
    }

    const visible = new IntersectionObserver(([entry]) => {
      cancelAnimationFrame(frame);
      if (entry.isIntersecting) frame = requestAnimationFrame(loop);
    });
    visible.observe(el);
    const hold = () => { touching = true; };
    const release = () => {
      touching = false;
      resumeAt.current = performance.now() + 850;
    };
    const wheel = (event: WheelEvent) => { if (event.deltaX || event.shiftKey) release(); };
    el.addEventListener("touchstart", hold, { passive: true });
    el.addEventListener("touchend", release);
    el.addEventListener("touchcancel", release);
    el.addEventListener("wheel", wheel, { passive: true });
    return () => {
      cancelAnimationFrame(frame);
      visible.disconnect();
      resize.disconnect();
      el.removeEventListener("touchstart", hold);
      el.removeEventListener("touchend", release);
      el.removeEventListener("touchcancel", release);
      el.removeEventListener("wheel", wheel);
    };
  }, [pauseForPreview, reduced, speed]);

  function move(direction: number) {
    const el = track.current!;
    const run = el.children[0];
    const stride = run.getBoundingClientRect().width / run.childElementCount;
    resumeAt.current = performance.now() + 750;
    el.scrollBy({ left: direction * stride, behavior: reduced ? "instant" : "smooth" });
  }

  return { track, move };
}
