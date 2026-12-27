"use client";

import { useEffect } from "react";
import { trackGtmEvent, type GtmEventName } from "@/lib/gtm";

export function JournalEvents({ slug, category }: { slug: string; category: string }) {
  useEffect(() => {
    const main = document.querySelector(".journal-page");
    const article = main?.querySelector("article.feature");
    if (!main || !article) return;
    const events = new AbortController();
    const { signal } = events;
    const sent = new Set<GtmEventName>();
    const send = (name: GtmEventName, once = false) => {
      if (once && sent.has(name)) return;
      sent.add(name);
      trackGtmEvent(name, { article_slug: slug, article_category: category });
    };
    const progress = () => {
      const rect = article.getBoundingClientRect();
      if (rect.height === 0) return;
      const fraction = (innerHeight - rect.top) / rect.height;
      if (fraction >= 0.5) send("journal_scroll_50", true);
      if (fraction >= 0.9) send("journal_scroll_90", true);
    };
    const frame = requestAnimationFrame(() => {
      send("journal_view", true);
      progress();
    });
    window.addEventListener("scroll", progress, { passive: true, signal });
    const planner = main.querySelector("#planner");
    const used = () => send("calculator_used", true);
    planner?.addEventListener("input", used, { signal });
    planner?.addEventListener(
      "estimate-ready",
      () => {
        used();
        send("calculator_completed", true);
      },
      { signal },
    );
    main.addEventListener(
      "click",
      (event) => {
        if (!(event.target instanceof Element)) return;
        const link = event.target.closest("a");
        if (!link) return;
        if (link.hostname === "wa.me") send("journal_whatsapp_click");
        else if (link.pathname.startsWith("/maps/")) send("journal_get_directions_click");
        else if (link.pathname.startsWith("/journal/") && link.pathname !== location.pathname)
          send("journal_related_article_click");
        else if (link.pathname.startsWith("/collections/") || /^\/[^/]+-jamshedpur$/.test(link.pathname))
          send("journal_collection_click");
      },
      { signal },
    );
    return () => {
      cancelAnimationFrame(frame);
      events.abort();
    };
  }, [slug, category]);
  return null;
}
