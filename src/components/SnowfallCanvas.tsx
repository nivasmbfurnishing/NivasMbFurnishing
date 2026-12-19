"use client";

import { useEffect, useRef } from "react";

// Paint the soft edges once, instead of blurring individual flakes per frame.
function sprite(gold: boolean, soft: boolean) {
  const canvas = document.createElement("canvas");
  canvas.width = canvas.height = 40;
  const ctx = canvas.getContext("2d")!;
  const gradient = ctx.createRadialGradient(20, 20, 0, 20, 20, 20);
  const rgb = gold ? "255,198,102" : "255,249,240";
  gradient.addColorStop(0, `rgba(${rgb},1)`);
  gradient.addColorStop(soft ? 0.25 : 0.47, `rgba(${rgb},${soft ? 0.44 : 0.85})`);
  gradient.addColorStop(1, `rgba(${rgb},0)`);
  ctx.fillStyle = gradient;
  ctx.fillRect(0, 0, 40, 40);
  return canvas;
}

export function SnowfallCanvas() {
  const ref = useRef<HTMLCanvasElement>(null);
  useEffect(() => {
    const canvas = ref.current!;
    const context = canvas.getContext("2d");
    if (!context) return;
    const ctx = context;
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)");
    const flakes = [sprite(false, false), sprite(false, true), sprite(true, true)];
    let width = 0;
    let height = 0;
    let frame = 0;
    let previous = 0;
    const random = Math.random;

    function particle() {
      const depth = random();
      const gold = depth < 0.24;
      const near = depth > 0.93;
      return {
        image: flakes[gold ? 2 : near ? 1 : 0],
        x: random() * width,
        y: random() * height,
        radius: gold ? 1 + random() * 3 : near ? 4 + random() * 6 : 0.6 + depth ** 3 * 3,
        speed: gold ? -4 - random() * 7 : 7 + depth ** 2 * (24 + random() * 26),
        alpha: near ? 0.35 : 0.3 + random() * 0.65,
        phase: random() * Math.PI * 2,
        frequency: gold ? 2 + random() : 0.4 + random() * 0.6,
      };
    }
    let particles: ReturnType<typeof particle>[] = [];

    function draw(time: number) {
      const dt = Math.min((time - previous) / 1000, 0.05);
      previous = time;
      const t = time / 1000;
      const wind = 6 * Math.sin(t * 0.38);
      ctx.clearRect(0, 0, width, height);
      for (const p of particles) {
        const wave = t * p.frequency + p.phase;
        p.x += (wind + Math.sin(wave) * 9) * dt;
        p.y += p.speed * dt;
        if (p.y > height + 10 || p.y < -10) {
          p.y = p.speed > 0 ? -10 : height + 10;
          p.x = random() * width;
        }
        if (p.x > width + 10) p.x = -10;
        if (p.x < -10) p.x = width + 10;
        const r = p.radius;
        ctx.globalAlpha = (0.65 + 0.35 * Math.cos(wave)) * p.alpha;
        ctx.drawImage(p.image, p.x - r, p.y - r, r * 2, r * 2);
      }
      frame = requestAnimationFrame(draw);
    }

    function reset() {
      cancelAnimationFrame(frame);
      const ratio = Math.min(window.devicePixelRatio, 1.5);
      width = canvas.clientWidth;
      height = canvas.clientHeight;
      canvas.width = width * ratio;
      canvas.height = height * ratio;
      ctx.scale(ratio, ratio);
      if (reduced.matches || document.hidden) return;
      const count = Math.min(width < 700 ? 90 : 340, Math.round(width * height / 4100));
      particles = Array.from({ length: count }, particle);
      frame = requestAnimationFrame(draw);
    }

    const observer = new ResizeObserver(reset);
    observer.observe(canvas);
    reduced.addEventListener("change", reset);
    document.addEventListener("visibilitychange", reset);
    return () => {
      cancelAnimationFrame(frame);
      observer.disconnect();
      reduced.removeEventListener("change", reset);
      document.removeEventListener("visibilitychange", reset);
    };
  }, []);
  return <canvas ref={ref} aria-hidden="true" />;
}
