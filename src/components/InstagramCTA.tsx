"use client";

import { motion, useMotionValue, useSpring } from "framer-motion";
import { useReducedMotion } from "./useReducedMotion";
import { ArrowUpRight } from "lucide-react";
import { trackGtmEvent } from "@/lib/gtm";

export function InstagramCTA({ href }: { href: string }) {
  const reduced = useReducedMotion();
  const offsetX = useMotionValue(0);
  const offsetY = useMotionValue(0);
  const spring = { damping: 22, stiffness: 260 };
  const x = useSpring(offsetX, spring);
  const y = useSpring(offsetY, spring);

  return (
    <motion.a
      href={href}
      target="_blank"
      tabIndex={0}
      rel="noopener noreferrer"
      className="instagram"
      style={{ x, y }}
      onClick={() => trackGtmEvent("instagram_click")}
      whileHover={reduced ? undefined : "hover"}
      whileTap={reduced ? undefined : { scale: 0.97 }}
      onPointerMove={(event) => {
        if (reduced || event.pointerType !== "mouse") return;
        const rect = event.currentTarget.getBoundingClientRect();
        offsetX.set((event.clientX - rect.left - rect.width / 2) * 0.045);
        offsetY.set((event.clientY - rect.top - rect.height / 2) * 0.13);
      }}
      onPointerLeave={() => {
        offsetX.set(0);
        offsetY.set(0);
      }}
    >
      <svg aria-hidden="true" width="19" height="19" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7">
        <rect x="2.5" y="2.5" width="19" height="19" rx="5.7" />
        <circle cx="12" cy="12" r="4.6" />
        <circle cx="17.7" cy="6.4" r="1.2" fill="currentColor" stroke="none" />
      </svg>
      Discover NIVAS on Instagram
      <motion.span variants={{ hover: { x: 2.5, y: -2.5 } }}>
        <ArrowUpRight aria-hidden="true" size={18} strokeWidth={1.6} />
      </motion.span>
    </motion.a>
  );
}
