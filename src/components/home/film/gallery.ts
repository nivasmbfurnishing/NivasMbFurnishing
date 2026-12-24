import { gsap } from "gsap";
import { reels } from "@/data/reels";
import { createPlayback } from "./playback";

const desktop = { spacing: 1.12, angle: 3.75, drop: .064, shrink: .135, fan: 1.85, turn: .98 };
const mobile = { spacing: 1.045, angle: 3.2, drop: .055, shrink: .12, fan: 1.52, turn: .82 };
const count = reels.length;
const wrap = gsap.utils.wrap(0, count);
const distance = gsap.utils.wrap(-count / 2, count / 2);
const clamp = gsap.utils.clamp(0, 1);
const ease = gsap.parseEase("power3.inOut");

export function mountJournal(root: HTMLElement, select: (index: number) => void,
  blocked: (value: boolean) => void, setPaused: (value: boolean) => void) {
  const stage = root.querySelector<HTMLElement>(".film-stage")!;
  const cards = Array.from(stage.querySelectorAll<HTMLButtonElement>(".film-card"));
  const cursor = stage.querySelector<HTMLElement>(".film-cursor")!;
  const motion = matchMedia("(prefers-reduced-motion: reduce)");
  const mouse = matchMedia("(hover: hover) and (pointer: fine)");
  const state = { position: 0, fan: 0 };
  const playback = createPlayback(root, () => move(1), blocked);
  const controller = new AbortController();
  const options = { signal: controller.signal };
  let layout = desktop, width = 0, current = 0, destination = 0;
  let tween: gsap.core.Tween | undefined;
  let entrance: gsap.core.Timeline | undefined;
  let drag: { id: number; start: number; y: number; origin: number; last: number; time: number; velocity: number } | null = null;
  let dragged = false, wheelTimer = 0;
  setPaused(playback.isPaused());

  function draw() {
    // All transforms derive from the same continuous position. The wrap is
    // seven cards from centre, outside even the widest stage.
    const { position, fan } = state;
    const { spacing, angle, drop, shrink } = layout;
    const next = wrap(Math.round(position));
    if (current !== next) {
      const follow = document.activeElement === cards[current] && cards[current].matches(":focus-visible");
      current = next;
      select(next);
      playback.select(next);
      if (follow) cards[next].focus({ preventScroll: true });
    }
    const lift = 1 - Math.pow(1 - clamp(fan * 2.6), 3);
    cards.forEach((card, i) => {
      const d = distance(i - position);
      const a = Math.abs(d);
      if (a > 4.3) {
        if (card.style.visibility !== "hidden") card.style.visibility = "hidden";
        return;
      }
      const depth = Math.min(a, 3.5);
      const side = Math.sign(d);
      const open = fan === 1 ? 1 : ease(clamp((fan - .12 - depth * .063) / .64));
      const arc = Math.sin(open * Math.PI);
      const scale = 1 - shrink * depth + .009 * depth * depth;
      const size = (.91 + .09 * lift - .024 * depth) * (1 - open) + scale * open;
      const rotation = d * (angle * open + 2.3 * (1 - open)) + side * arc * depth * 6;
      const radians = rotation * Math.PI / 180;
      // Rotate around the lower edge of the stack and ease the pivot towards
      // the centre as the samples separate.
      const pivot = (1 - open) * size * .82;
      const x = d * (spacing - .035 * depth) * open + pivot * Math.sin(radians);
      const y = drop * Math.pow(depth, 1.48) * open + .12 * (1 - lift) -
        .095 * arc * depth + pivot * (1 - Math.cos(radians));
      card.style.transform = `translate3d(${x*width}px,${y*width}px,0) rotate(${rotation}deg) scale(${size})`;
      card.style.zIndex = String(100 - Math.round(a * 10));
      if (card.style.visibility !== "visible") card.style.visibility = "visible";
    });
  }

  function measure() {
    width = cards[0].offsetWidth;
    layout = stage.clientWidth <= 700 ? mobile : desktop;
    draw();
  }
  const resize = new ResizeObserver(measure);
  resize.observe(cards[0]);
  resize.observe(stage);
  measure();

  function settle() {
    state.position = destination = wrap(Math.round(destination));
    draw();
    playback.moving(false);
    delete stage.dataset.moving;
  }
  function finishFan() {
    if (state.fan === 1) return;
    entrance?.progress(1);
    if (state.fan !== 1) {
      state.fan = 1;
      draw();
    }
    root.dataset.unfolded = "true";
  }
  function stop() {
    finishFan();
    window.clearTimeout(wheelTimer);
    tween?.kill();
    playback.moving(true);
    stage.dataset.moving = "true";
  }
  function snap(target: number, instant = false) {
    stop();
    destination = Math.round(target);
    if (motion.matches || instant || Math.abs(destination-state.position) < .001) return settle();
    tween = gsap.to(state, {
      position: destination, duration: layout.turn, ease: "power3.out",
      onUpdate: draw, onComplete: settle,
    });
  }
  function move(step: number) { snap(destination + step); }

  const heading = root.querySelector<HTMLElement>(".film-heading")!;
  const reveal = gsap.timeline({ paused: true })
    .from(heading.querySelectorAll(".film-mark, .film-kicker"), { opacity: 0, y: 8, stagger: .09, duration: .55 })
    .from(heading.querySelectorAll("h2 > *"), { yPercent: 115, stagger: .09, duration: .85, ease: "power3.out" }, .1)
    .from(heading.querySelector(".film-deck"), { opacity: 0, y: 9, duration: .62 }, .45);
  const intro = new IntersectionObserver(entries => {
    for (const entry of entries) {
      if (!entry.isIntersecting) continue;
      intro.unobserve(entry.target);
      reveal.play();
      if (entry.target !== stage || state.fan === 1) continue;
      stage.dataset.moving = "true";
      entrance = gsap.timeline({ onComplete() {
        root.dataset.unfolded = "true";
        playback.moving(false);
        delete stage.dataset.moving;
      } }).to(state, { fan: 1, duration: layout.fan, ease: "none", onUpdate: draw });
    }
  }, { threshold: .14 });
  intro.observe(heading);
  intro.observe(stage);

  function preference() {
    if (motion.matches) {
      reveal.progress(1);
      snap(Math.round(state.position), true);
      playback.pause(true);
      setPaused(true);
    }
  }
  preference();
  motion.addEventListener("change", preference, options);

  const cursorX = gsap.quickTo(cursor, "x", { duration: .16, ease: "power2.out" });
  const cursorY = gsap.quickTo(cursor, "y", { duration: .16, ease: "power2.out" });
  stage.addEventListener("pointerdown", e => {
    if (!e.isPrimary || e.button !== 0) return;
    drag = { id: e.pointerId, start: e.clientX, y: e.clientY, origin: state.position, last: e.clientX, time: e.timeStamp, velocity: 0 };
    dragged = false;
  }, options);
  stage.addEventListener("pointermove", e => {
    if (e.pointerType === "mouse" && mouse.matches && !motion.matches) {
      cursorX(e.clientX);
      cursorY(e.clientY);
      cursor.dataset.mode = !dragged && cards[current].contains(e.target as Node) ? "view" : "drag";
    }
    if (!drag || drag.id !== e.pointerId) return;
    const dx = drag.start - e.clientX;
    if (!dragged) {
      if (Math.abs(dx) < 6) return;
      if (Math.abs(dx) < Math.abs(drag.y - e.clientY)) { drag = null; return; }
      stage.setPointerCapture(e.pointerId);
      dragged = true;
      stop();
      drag.origin = state.position;
    }
    const speed = (drag.last - e.clientX) / Math.max(8, e.timeStamp - drag.time);
    drag.velocity = .38 * drag.velocity + .62 * speed;
    drag.time = e.timeStamp;
    drag.last = e.clientX;
    state.position = drag.origin + dx / (width * layout.spacing);
    draw();
  }, options);
  stage.addEventListener("pointerleave", () => { delete cursor.dataset.mode; }, options);
  function release(e: PointerEvent) {
    if (!drag || drag.id !== e.pointerId) return;
    if (dragged) {
      const speed = e.timeStamp - drag.time > 100 || e.type === "pointercancel" ? 0 : drag.velocity;
      snap(state.position + gsap.utils.clamp(-1.25, 1.25, speed * 150 / width));
    }
    drag = null;
  }
  window.addEventListener("pointerup", release, options);
  window.addEventListener("pointercancel", release, options);
  stage.addEventListener("click", e => {
    if (dragged && e.detail) { e.preventDefault(); e.stopPropagation(); }
    dragged = false;
  }, { ...options, capture: true });
  stage.addEventListener("wheel", e => {
    if (drag || e.ctrlKey || Math.abs(e.deltaX) <= Math.abs(e.deltaY)) return;
    e.preventDefault();
    stop();
    state.position += gsap.utils.clamp(-.75, .75, e.deltaX / width);
    draw();
    wheelTimer = window.setTimeout(() => snap(state.position), 140);
  }, { ...options, passive: false });

  return {
    move,
    pause(value: boolean) {
      playback.pause(value);
      setPaused(value);
    },
    view(index: number) {
      playback.modal(true);
      delete cursor.dataset.mode;
      snap(state.position + distance(index - state.position));
    },
    resume() {
      cards[current].focus({ preventScroll: true });
      playback.modal(false);
    },
    destroy() {
      controller.abort();
      intro.disconnect();
      resize.disconnect();
      window.clearTimeout(wheelTimer);
      cursorX.tween.kill();
      cursorY.tween.kill();
      entrance?.kill();
      reveal.revert();
      tween?.kill();
      playback.destroy();
    },
  };
}
