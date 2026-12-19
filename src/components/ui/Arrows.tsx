"use client";

import { ArrowLeft, ArrowRight } from "lucide-react";
import { motion } from "framer-motion";
import { useReducedMotion } from "@/components/useReducedMotion";

export function Arrows({ label, move, start, end }: {
  label: string;
  move: (delta: number) => void;
  start?: boolean;
  end?: boolean;
}) {
  const reduced = useReducedMotion();
  return (
    <div className="arrows">
      {[-1, 1].map((step) => (
        <motion.button key={step} type="button" className="circle"
          aria-label={(step < 0 ? "Previous " : "Next ") + label}
          disabled={step < 0 ? start : end} onClick={() => move(step)}
          whileTap={reduced ? undefined : { scale: 0.93 }}
          whileHover={reduced ? undefined : { scale: 1.05 }}>
          {step < 0 ? <ArrowLeft /> : <ArrowRight />}
        </motion.button>
      ))}
    </div>
  );
}
