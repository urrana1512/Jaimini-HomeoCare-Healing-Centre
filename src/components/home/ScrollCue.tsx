"use client";

import React from "react";
import { motion, useReducedMotion } from "framer-motion";
import { useScrolled } from "@/hooks/useScrolled";

interface ScrollCueProps {
  ready: boolean;
}

export default function ScrollCue({ ready }: ScrollCueProps) {
  const prefersReducedMotion = useReducedMotion();
  const hasScrolled = useScrolled(40);

  if (prefersReducedMotion) return null;

  return (
    <motion.div
      aria-hidden="true"
      initial={{ opacity: 0 }}
      animate={{ opacity: ready && !hasScrolled ? 1 : 0 }}
      transition={{
        duration: 0.45,
        delay: ready && !hasScrolled ? 2.0 : 0,
      }}
      className="hidden lg:flex [@media(max-height:520px)_and_(orientation:landscape)]:hidden pointer-events-none absolute bottom-8 left-1/2 -translate-x-1/2 z-30 flex-col items-center space-y-2"
    >
      <span className="text-[10px] font-medium uppercase tracking-[0.26em] text-gold-text/85">
        Scroll
      </span>
      <div className="relative w-px h-9 bg-warm-gold/35 overflow-hidden">
        <span className="absolute top-0 left-1/2 -translate-x-1/2 w-[3px] h-[3px] rounded-full bg-forest-green animate-scroll-cue-dot" />
      </div>
    </motion.div>
  );
}
