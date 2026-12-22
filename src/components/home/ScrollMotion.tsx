"use client";

import { useEffect } from "react";
import { gsap } from "gsap";

export function ScrollMotion() {
  useEffect(() => {
    // Let the browser position initial fragment links before animating in-page navigation.
    const enableSmoothLinks = () => { document.documentElement.dataset.scrollBehavior = "smooth"; };
    if (document.readyState === "complete") enableSmoothLinks();
    else window.addEventListener("load", enableSmoothLinks, { once: true });
    const media = gsap.matchMedia();
    let disposed = false;
    let refreshFrame = 0;
    const events = new AbortController();
    import("gsap/ScrollTrigger").then(({ ScrollTrigger }) => {
      if (disposed) return;
      gsap.registerPlugin(ScrollTrigger);
      function scheduleRefresh() {
        if (disposed || refreshFrame || document.hidden) return;
        refreshFrame = requestAnimationFrame(() => {
          refreshFrame = 0;
          ScrollTrigger.refresh();
        });
      }
      document.fonts.ready.then(scheduleRefresh);
      window.addEventListener("load", scheduleRefresh, { once: true, signal: events.signal });
      document.addEventListener("visibilitychange", scheduleRefresh, { signal: events.signal });
      // The photographs use reserved aspect ratios. Refresh when a section changes size.
      const resize = new ResizeObserver(scheduleRefresh);
      resize.observe(document.body);
      events.signal.addEventListener("abort", () => resize.disconnect());
      media.add("(prefers-reduced-motion: no-preference)", () => {
        const entrance = (trigger: string) => ({ trigger, start: "top 92%", once: true });
        const campaign = document.querySelector("#campaign");
        if (campaign) {
          gsap.from(".campaign-art", {
            scale: 1.09, transformOrigin: "74% 45%", ease: "none",
            scrollTrigger: { trigger: campaign, start: "top bottom", end: "bottom 45%", scrub: true },
          });
          gsap.from(".campaign-copy > *", {
            y: 18, opacity: 0, stagger: .09, duration: .8, ease: "power3.out",
            scrollTrigger: entrance("#campaign"),
          });
        }
        gsap.from(".story-photo", {
          clipPath: "inset(12% 7% 12% 7%)", duration: 1.3, ease: "power3.out",
          scrollTrigger: entrance(".story"),
        });
        gsap.from(".story-copy > *", {
          y: 30, opacity: 0, stagger: 0.09, duration: 0.85, ease: "power2.out",
          scrollTrigger: entrance(".story-copy"),
        });
        gsap.from(".catalogue h2", { y: 26, duration: 0.85, scrollTrigger: entrance(".catalogue") });
        gsap.fromTo(".swatches img", { yPercent: -6 }, {
          yPercent: 6, ease: "none",
          scrollTrigger: { trigger: ".swatches", start: "top bottom", end: "bottom top", scrub: true },
        });
        gsap.from(".show-photos > div", {
          y: 40, stagger: 0.14, duration: 1, ease: "power3.out", scrollTrigger: entrance(".show-photos"),
        });
        gsap.from(".invitation h2", {
          y: 24, clipPath: "inset(0 0 90% 0)", duration: 1, ease: "power3.out",
          scrollTrigger: entrance(".invitation h2"),
        });
      });
      media.add("(min-width: 960px) and (prefers-reduced-motion: no-preference)", () => {
        gsap.to(".hero-view", {
          yPercent: 13, ease: "none", scrollTrigger: { trigger: ".hero", start: "top top", end: "bottom top", scrub: true },
        });
        gsap.fromTo(".swatches", { xPercent: -2 }, {
          xPercent: 2, ease: "none",
          scrollTrigger: { trigger: ".materials", start: "top bottom", end: "bottom top", scrub: true },
        });
      });
    });
    return () => {
      window.removeEventListener("load", enableSmoothLinks);
      delete document.documentElement.dataset.scrollBehavior;
      disposed = true;
      events.abort();
      cancelAnimationFrame(refreshFrame);
      media.revert();
    };
  }, []);
  return null;
}
