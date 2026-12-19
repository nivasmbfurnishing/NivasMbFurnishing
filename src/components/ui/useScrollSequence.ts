import { useEffect, useRef, useState } from "react";

// The sticky frame holds the current photograph. Real document positions
// double as link destinations, so touch, keyboard, history and wheel agree.
export function useScrollSequence(count: number) {
  const root = useRef<HTMLElement>(null);
  const [index, setIndex] = useState(0);
  const [preview, setPreview] = useState<number | null>(null);

  useEffect(() => {
    const section = root.current!;
    const points = section.querySelectorAll<HTMLElement>(".step-target");
    const frame = section.querySelector<HTMLElement>(".sequence-frame")!;
    let offset = 0;
    let step = 0;
    function sync() {
      if (!step) return;
      const progress = (offset - section.getBoundingClientRect().top) / step;
      setIndex(Math.min(count - 1, Math.max(0, Math.round(progress))));
      setPreview(null);
    }
    function measure() {
      step = points[1].offsetTop - points[0].offsetTop;
      offset = parseFloat(getComputedStyle(frame).top) || 0;
      if (step) sync();
      else {
        const target = Array.from(points).findIndex((point) => point.id && "#" + point.id === location.hash);
        if (target >= 0) setIndex(target);
      }
    }
    const observer = new ResizeObserver(measure);
    observer.observe(section);
    measure();
    window.addEventListener("scroll", sync, { passive: true });
    window.addEventListener("hashchange", measure);
    return () => {
      observer.disconnect();
      window.removeEventListener("scroll", sync);
      window.removeEventListener("hashchange", measure);
    };
  }, [count]);

  function choose(next: number) {
    const points = root.current!.querySelectorAll<HTMLElement>(".step-target");
    const n = (next + count) % count;
    setPreview(null);
    setIndex(n);
    if (points[1].offsetTop !== points[0].offsetTop) {
      // The frame doesn't move. Only the scroll position within its track changes.
      points[n].scrollIntoView({ behavior: "instant", block: "start" });
    }
  }

  return { root, index: preview ?? index, choose, setPreview };
}
