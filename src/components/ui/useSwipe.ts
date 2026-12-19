import { useRef, type Touch, type TouchEvent } from "react";

export function useSwipe(move: (step: number) => void) {
  const start = useRef<Touch | null>(null);
  return {
    onTouchStart(event: TouchEvent) {
      start.current = event.touches.length === 1 ? event.touches[0] : null;
    },
    onTouchEnd(event: TouchEvent) {
      if (!start.current) return;
      const dx = start.current.clientX - event.changedTouches[0].clientX;
      const dy = start.current.clientY - event.changedTouches[0].clientY;
      if (Math.abs(dx) > Math.max(48, Math.abs(dy) * 1.5)) move(Math.sign(dx));
      start.current = null;
    },
  };
}
