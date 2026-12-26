import { gsap } from "gsap";
import { reels } from "@/data/reels";

const policy = { seconds: 12, enter: .38, leave: .17, desktop: 5, mobile: 2 };
type Device = Navigator & { connection?: { saveData?: boolean }; deviceMemory?: number };

export function createPlayback(root: HTMLElement, advance: () => void, onBlocked: (blocked: boolean) => void) {
  const videos = Array.from(root.querySelectorAll<HTMLVideoElement>(".film-card video"));
  const progress = root.querySelector<HTMLElement>(".film-progress i");
  const device = navigator as Device;
  const modest = (device.deviceMemory ?? 8) <= 4 || device.hardwareConcurrency <= 4;
  const visible = new Set<HTMLVideoElement>();
  const playing = new Set<HTMLVideoElement>();
  const positions = new Map<HTMLVideoElement, number>();
  const denied = new Set<HTMLVideoElement>();
  const phone = matchMedia("(max-width: 700px)");
  const motion = matchMedia("(prefers-reduced-motion: reduce)");
  let limit = policy.desktop;
  let active = 0, moving = true, modal = false, hover = false, focused = false;
  let paused = motion.matches || Boolean(device.connection?.saveData);
  let elapsed = 0, last = 0, ticking = false, destroyed = false;
  let samples = 0, dropped = 0;

  // Accumulate media time, including wraps of short films. Stalls and hidden
  // intervals add nothing. The same clock paints the line and turns the page.
  function tick() {
    const video = videos[active];
    const now = video.currentTime;
    if (!video.paused && !video.seeking && Number.isFinite(video.duration)) {
      const delta = now >= last ? now - last : video.duration - last + now;
      elapsed += delta;
      if (progress) progress.style.transform = "scaleX(" + Math.min(1, elapsed / policy.seconds) + ")";
    }
    last = now;
    if (elapsed >= policy.seconds) return advance();
    if (limit > 1 && video.getVideoPlaybackQuality) {
      const { totalVideoFrames, droppedVideoFrames } = video.getVideoPlaybackQuality();
      if (totalVideoFrames - samples >= 90) {
        if ((droppedVideoFrames - dropped) / (totalVideoFrames - samples) > .12) {
          limit = Math.max(1, playing.size - 2);
          sync();
        }
        samples = totalVideoFrames;
        dropped = droppedVideoFrames;
      }
    }
  }

  function clock() {
    const video = videos[active];
    const run = !motion.matches && !moving && !hover && !focused && playing.has(video) && !denied.has(video);
    if (run === ticking) return;
    ticking = run;
    if (run) {
      last = video.currentTime;
      gsap.ticker.add(tick);
    } else gsap.ticker.remove(tick);
  }

  function reset() {
    elapsed = 0;
    last = videos[active].currentTime;
    samples = dropped = 0;
    if (progress) progress.style.transform = "scaleX(0)";
  }

  function release(video: HTMLVideoElement) {
    if (!video.hasAttribute("src")) return;
    positions.set(video, video.currentTime);
    video.pause();
    video.removeAttribute("src");
    video.load();
  }

  function sync() {
    const cap = Math.min(limit, motion.matches || device.connection?.saveData ? 1 :
      phone.matches ? (modest ? 1 : policy.mobile) : modest ? 3 : policy.desktop);
    const wanted = new Set<HTMLVideoElement>();
    if (!paused && !modal && !document.hidden) {
      for (const offset of [0, 1, -1, 2, -2]) {
        const video = videos[(active + offset + videos.length) % videos.length];
        if (visible.has(video)) wanted.add(video);
        if (wanted.size === cap) break;
      }
    }
    for (const video of playing) {
      if (!wanted.has(video)) {
        video.pause();
        playing.delete(video);
      }
    }
    // Retain adjacent decoders for reverse swipes. Park distant clips.
    videos.forEach((video, i) => {
      const gap = Math.abs(i - active);
      if (Math.min(gap, videos.length - gap) > (phone.matches ? 2 : 3)) release(video);
    });
    for (const video of wanted) {
      if (playing.has(video) || denied.has(video)) continue;
      playing.add(video);
      video.muted = true;
      if (!video.src) {
        video.src = reels[videos.indexOf(video)].src;
        video.currentTime = positions.get(video) ?? 0;
      }
      void video.play().catch(error => {
        if (destroyed || !playing.has(video) || error.name === "AbortError") return;
        playing.delete(video);
        denied.add(video);
        if (video === videos[active]) onBlocked(true);
        clock();
      });
    }
    clock();
  }

  // All cards overlap during the entrance. Observe the stage separately so
  // the initial stack doesn't fetch all fifteen posters at once.
  let nearby = false;
  function preparePosters() {
    if (!nearby) return;
    const radius = phone.matches ? 2 : 4;
    for (let offset = -radius; offset <= radius; offset++) {
      const index = (active + offset + videos.length) % videos.length;
      if (!videos[index].poster) videos[index].poster = reels[index].poster;
    }
  }
  const approach = new IntersectionObserver(([entry]) => {
    nearby = entry.isIntersecting;
    preparePosters();
  }, { rootMargin: "120px 0px" });
  approach.observe(root.querySelector(".film-stage")!);

  const observer = new IntersectionObserver(entries => {
    for (const entry of entries) {
      const video = entry.target as HTMLVideoElement;
      if (entry.intersectionRatio >= policy.enter) visible.add(video);
      else if (entry.intersectionRatio <= policy.leave) visible.delete(video);
    }
    sync();
  }, { threshold: [0, policy.leave, policy.enter] });

  const events = new AbortController();
  const options = { signal: events.signal };
  for (const video of videos) observer.observe(video);
  root.addEventListener("pointerenter", e => { hover = e.pointerType === "mouse"; clock(); }, options);
  root.addEventListener("pointerleave", () => { hover = false; clock(); }, options);
  root.addEventListener("focusin", e => {
    focused = e.target instanceof Element && e.target.matches(":focus-visible");
    clock();
  }, options);
  root.addEventListener("focusout", () => { focused = false; clock(); }, options);
  document.addEventListener("visibilitychange", sync, options);
  phone.addEventListener("change", () => { preparePosters(); sync(); }, options);

  return {
    select(index: number) {
      if (index === active) return;
      active = index;
      preparePosters();
      reset();
      onBlocked(denied.has(videos[index]));
      sync();
    },
    moving(value: boolean) {
      moving = value;
      if (!moving) reset();
      clock();
    },
    modal(value: boolean) {
      modal = value;
      if (!value) reset();
      sync();
    },
    pause(value: boolean) {
      paused = value;
      if (!paused) {
        denied.clear();
        onBlocked(false);
      }
      sync();
    },
    isPaused: () => paused,
    destroy() {
      destroyed = true;
      events.abort();
      observer.disconnect();
      approach.disconnect();
      gsap.ticker.remove(tick);
      videos.forEach(release);
    },
  };
}
