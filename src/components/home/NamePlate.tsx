"use client";

import React, { useState } from "react";
import Link from "next/link";
import { motion, useReducedMotion } from "framer-motion";

interface NamePlateProps {
  ready: boolean;
}

export default function NamePlate({ ready }: NamePlateProps) {
  const prefersReducedMotion = useReducedMotion();
  const [expanded, setExpanded] = useState(false);

  return (
    <motion.div
      initial={prefersReducedMotion ? { opacity: 1 } : { opacity: 0, x: 12 }}
      animate={ready ? { opacity: 1, x: 0 } : { opacity: 0, x: 12 }}
      transition={{
        duration: prefersReducedMotion ? 0 : 0.5,
        delay: prefersReducedMotion || !ready ? 0 : 2.0,
        ease: [0.22, 1, 0.36, 1],
      }}
      className="hidden md:block [@media(max-height:520px)_and_(orientation:landscape)]:hidden absolute bottom-[22%] right-[6%] xl:right-[8%] z-30"
    >
      <Link
        href="/about"
        onMouseEnter={() => setExpanded(true)}
        onMouseLeave={() => setExpanded(false)}
        onFocus={() => setExpanded(true)}
        onBlur={() => setExpanded(false)}
        className="group block bg-ivory/92 backdrop-blur-[6px] border border-warm-gold/45 hover:border-forest-green/45 px-4 py-2.5 rounded-sm shadow-[0_6px_24px_rgba(26,26,26,0.06)] transition-all duration-300 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-forest-green focus-visible:ring-offset-2 focus-visible:ring-offset-ivory"
      >
        <div className="flex items-center space-x-2.5">
          <span className="w-1.5 h-1.5 rounded-full bg-forest-green shrink-0" />
          <span className="font-heading text-sm font-semibold text-forest-deep tracking-wide">
            Dr. Niyati Rana
          </span>
        </div>
        <div
          className={`overflow-hidden transition-all duration-300 ${
            expanded ? "max-h-10 opacity-100 mt-1" : "max-h-6 opacity-80 mt-0.5"
          }`}
        >
          <p className="text-[10px] tracking-[0.14em] uppercase text-gold-text whitespace-nowrap">
            Homeopathy · Reiki · Lama Fera · Tarot
          </p>
        </div>
      </Link>
    </motion.div>
  );
}
