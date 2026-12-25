import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import type { createRenderer } from "./renderer";

gsap.registerPlugin(ScrollTrigger);

export function mountCamera(root: HTMLElement, portrait: boolean) {
  const stage = root.querySelector<HTMLElement>("[data-stage]")!;
  const canvas = root.querySelector("canvas")!;
  const skip = root.querySelector("button")!;
  const link = root.querySelector("a")!;
  const events = new AbortController();
  const { signal } = events;
  let renderer: ReturnType<typeof createRenderer> | undefined;
  let active = false;
  let loading = false;
  let last = -1;

  const camera = { progress: 0 };
  function paint() {
    const { progress } = camera;
    const position = Math.min(.897, progress);
    root.toggleAttribute("data-ready", progress >= .965);
    root.toggleAttribute("data-still", progress >= .897);
    if (!renderer || !active || position === last) return;
    renderer.draw(position);
    last = position;
    if (!root.hasAttribute("data-rendered")) root.setAttribute("data-rendered", "");
  }

  function resize() {
    const width = stage.clientWidth, height = stage.clientHeight;
    if (!width || !height || !renderer) return;
    // Cap fill rate on high-DPI displays and avoid allocating a 4K buffer
    // for a plate with a much smaller native resolution.
    const ratio = Math.min(window.devicePixelRatio, 2, (portrait ? 1672 : 2048) / Math.max(width, height));
    canvas.width = Math.round(width * ratio);
    canvas.height = Math.round(height * ratio);
    last = -1;
    paint();
  }

  const timeline = gsap.timeline({ paused: true, onUpdate: paint })
    .to(camera, { progress: 1, duration: 1, ease: "none" }, 0)
    .fromTo(root, { "--settle": 0 }, { "--settle": 1, duration: .048 }, .856)
    .from(root.querySelectorAll("[data-line]"), {
      y: 25, opacity: 0, stagger: .013, duration: .044, ease: "power2.out",
    }, .903)
    .from(root.querySelector("p"), { y: 18, opacity: 0, duration: .036 }, .931)
    .from(root.querySelector("[data-action]"), { y: 16, opacity: 0, duration: .037 }, .96);

  root.setAttribute("data-motion", "");
  const trigger = ScrollTrigger.create({
    animation: timeline,
    trigger: root,
    start: () => "top " + getComputedStyle(stage).top,
    end: () => "+=" + (root.offsetHeight - stage.offsetHeight),
    scrub: .22,
  });

  const size = new ResizeObserver(resize);
  size.observe(stage);
  const proximity = new IntersectionObserver(async ([entry]) => {
    active = entry.isIntersecting;
    if (!active) return;
    if (loading) return paint();
    loading = true;
    try {
      const { createRenderer } = await import("./renderer");
      if (signal.aborted) return;
      const scene = createRenderer(canvas, portrait, signal);
      await scene.load();
      if (signal.aborted) return;
      renderer = scene;
      resize();
    } catch {
      dispose();
    }
  }, { rootMargin: "125% 0px" });
  proximity.observe(root);

  function finish() {
    if (root.hasAttribute("data-ready")) return;
    window.scrollTo({ top: trigger.end, behavior: "instant" });
    trigger.update();
    trigger.getTween()?.progress(1);
    timeline.progress(1);
  }

  link.addEventListener("focus", finish, { signal });
  skip.addEventListener("click", () => {
    finish();
    link.focus({ preventScroll: true });
  }, { signal });
  canvas.addEventListener("webglcontextlost", dispose, { signal });

  function dispose() {
    if (signal.aborted) return;
    events.abort();
    size.disconnect();
    proximity.disconnect();
    trigger.kill(false);
    timeline.revert();
    root.removeAttribute("data-motion");
    root.removeAttribute("data-ready");
    root.removeAttribute("data-still");
    root.removeAttribute("data-rendered");
    root.style.removeProperty("--settle");
  }
  return dispose;
}
