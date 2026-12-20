import { useEffect, useRef } from "react";
import { animate } from "framer-motion";
import { useReducedMotion } from "@/components/useReducedMotion";

// Native horizontal scrolling preserves trackpad momentum and vertical page swipes.
// Keep the visible offset in the middle copy between gestures.
export function useLoop(speed: number, blocked = false) {
  const track = useRef<HTMLDivElement>(null);
  const step = useRef<(direction: number) => void>(() => {});
  const reduced = useReducedMotion();

  useEffect(() => {
    const el = track.current!;
    const run = el.children[0] as HTMLElement;
    const copies = Array.from(el.children) as HTMLElement[];
    let width = 0;
    let frame = 0;
    let last = 0;
    let remainder = 0;
    let timer = 0;
    let visible = false;
    let hovered = window.matchMedia("(hover: hover)").matches && el.matches(":hover");
    let touching = false;
    let dragged = false;
    let startX = 0;
    let startScroll = 0;
    let spring: { stop: () => void } | undefined;

    function measure() {
      const next = run.getBoundingClientRect().width;
      if (!next || next === width) return;
      el.scrollLeft = width ? (el.scrollLeft / width) * next : el.scrollLeft || next;
      width = next;
    }
    function recenter() {
      const x = el.scrollLeft;
      if (width && (x < width * .5 || x > width * 1.5)) {
        el.scrollLeft = x < width ? x + width : x - width;
      }
    }
    function loop(time: number) {
      remainder += Math.min(48, time - last) * speed / 1000;
      last = time;
      // Native scroll offsets round on some screens. Composite the fractional
      // travel so a slow rail advances on each display frame, even at 120 Hz.
      if (remainder >= 8) {
        recenter();
        el.scrollLeft += 8;
        remainder -= 8;
      }
      for (const copy of copies) copy.style.transform = "translate3d(" + -remainder + "px,0,0)";
      frame = requestAnimationFrame(loop);
    }
    function stop() {
      cancelAnimationFrame(frame);
      if (remainder) {
        for (const copy of copies) copy.style.removeProperty("transform");
        el.scrollLeft += remainder;
        remainder = 0;
      }
    }
    function sync() {
      stop();
      if (document.hidden || !visible || blocked) {
        spring?.stop();
        return;
      }
      if (timer || touching || el.querySelector(":focus-visible")) return;
      recenter();
      if (reduced || hovered) return;
      last = performance.now();
      frame = requestAnimationFrame(loop);
    }
    function hold(ms = 1200) {
      spring?.stop();
      stop();
      window.clearTimeout(timer);
      timer = window.setTimeout(() => { timer = 0; sync(); }, ms);
    }
    step.current = (direction) => {
      hold(1500);
      recenter();
      const target = el.scrollLeft + direction * width / run.childElementCount;
      if (reduced) el.scrollLeft = target;
      else spring = animate(el.scrollLeft, target, {
        type: "spring", duration: .52, bounce: .06, onUpdate: (x) => { el.scrollLeft = x; },
      });
    };

    const resize = new ResizeObserver(measure);
    resize.observe(run);
    measure();
    const observer = new IntersectionObserver(([entry]) => { visible = entry.isIntersecting; sync(); });
    observer.observe(el);
    const enter = (e: PointerEvent) => { if (e.pointerType === "mouse") { hovered = true; sync(); } };
    const leave = () => { hovered = false; sync(); };
    function start(e: PointerEvent) {
      if (!e.isPrimary || e.button !== 0) return;
      touching = true;
      dragged = false;
      startX = e.clientX;
      startScroll = el.scrollLeft;
      hold();
    }
    function drag(e: PointerEvent) {
      if (!touching || e.pointerType !== "mouse" || !e.buttons) return;
      if (!dragged && Math.abs(e.clientX - startX) < 5) return;
      if (!dragged) el.setPointerCapture(e.pointerId);
      dragged = true;
      el.scrollLeft = startScroll + startX - e.clientX;
    }
    function release(e: PointerEvent | TouchEvent) {
      if (e instanceof PointerEvent && e.type === "pointercancel" && e.pointerType === "touch") return;
      if (!touching) return;
      touching = false;
      hold();
    }
    function click(e: MouseEvent) {
      if (dragged && e.detail) { e.preventDefault(); e.stopPropagation(); }
      dragged = false;
    }
    function wheel(e: WheelEvent) { if (e.deltaX || e.shiftKey) hold(); }
    function settle() { if (!touching && !timer && !el.querySelector(":focus-visible")) recenter(); }
    const controller = new AbortController();
    const options = { signal: controller.signal, passive: true };
    el.addEventListener("pointerenter", enter, options);
    el.addEventListener("pointerleave", leave, options);
    el.addEventListener("pointerdown", start, options);
    el.addEventListener("pointermove", drag, options);
    window.addEventListener("pointerup", release, options);
    window.addEventListener("pointercancel", release, options);
    el.addEventListener("touchend", release, options);
    el.addEventListener("touchcancel", release, options);
    el.addEventListener("wheel", wheel, options);
    el.addEventListener("scrollend", settle, options);
    el.addEventListener("click", click, { capture: true, signal: controller.signal });
    el.addEventListener("focusin", sync, options);
    el.addEventListener("focusout", () => hold(500), options);
    document.addEventListener("visibilitychange", sync, options);
    return () => {
      controller.abort();
      stop();
      window.clearTimeout(timer);
      spring?.stop();
      observer.disconnect();
      resize.disconnect();
    };
  }, [blocked, reduced, speed]);

  return { track, move: (direction: number) => step.current(direction) };
}
