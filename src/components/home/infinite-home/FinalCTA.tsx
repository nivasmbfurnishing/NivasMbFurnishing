"use client";

import Image from "next/image";
import { useEffect, useRef } from "react";
import { ArrowDownToLine, ArrowUpRight } from "lucide-react";
import { WhatsAppIcon } from "@/components/ui/Social";
import { ContactLink } from "@/components/ui/ContactLink";
import { useReducedMotion } from "@/components/useReducedMotion";
import styles from "./infinite-home.module.css";

const portrait = "(max-aspect-ratio: 1/1)";

export function FinalCTA() {
  const section = useRef<HTMLElement>(null);
  const reduced = useReducedMotion();

  useEffect(() => {
    const root = section.current;
    if (!root || reduced || !window.IntersectionObserver || !window.createImageBitmap) return;
    const connection = (navigator as Navigator & { connection?: { saveData?: boolean } }).connection;
    if (connection?.saveData) return;

    const orientation = matchMedia(portrait);
    const compact = matchMedia("(max-height: 479px)");
    const events = new AbortController();
    let unmount: (() => void) | undefined;
    import("./camera").then(({ mountCamera }) => {
      if (events.signal.aborted) return;
      const configure = () => {
        unmount?.();
        unmount = compact.matches ? undefined : mountCamera(root, orientation.matches);
      };
      configure();
      orientation.addEventListener("change", configure, { signal: events.signal });
      compact.addEventListener("change", configure, { signal: events.signal });
    }).catch(() => unmount?.());

    return () => {
      events.abort();
      unmount?.();
    };
  }, [reduced]);

  return (
    <section id="infinite-home" ref={section} className={styles.journey}
      data-nav="contact" aria-labelledby="infinite-title">
      <div className={styles.stage} data-stage>
        <div className={styles.interior} role="img"
          aria-label="A sunlit living room with ivory bouclé seating. A framed picture leads into a walnut reading lounge, where a brass mirror reveals a bedroom with a burgundy plaster wall.">
          <picture>
            <source media={portrait} srcSet="/images/infinite-home/tall-poster.webp" />
            <Image src="/images/infinite-home/wide-poster.webp" alt="" fill unoptimized />
          </picture>
          <canvas aria-hidden="true" />
        </div>
        <button type="button" className={styles.skip} aria-label="Skip to WhatsApp invitation"
          title="Skip to WhatsApp invitation">
          <ArrowDownToLine aria-hidden />
        </button>
        <div className={styles.invitation}>
          <h2 id="infinite-title">
            <span><span data-line>Every room</span></span>{" "}
            <span><em data-line>tells a story.</em></span>
          </h2>
          <p>Let’s make yours unforgettable.</p>
          <div data-action>
            <ContactLink to="whatsapp" className={"button " + styles.link}>
              <WhatsAppIcon /> Chat on WhatsApp <ArrowUpRight aria-hidden />
            </ContactLink>
          </div>
        </div>
      </div>
    </section>
  );
}
