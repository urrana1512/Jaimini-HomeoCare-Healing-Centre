"use client";

import React, { RefObject } from "react";
import { motion } from "framer-motion";
import { useTypedPhrases } from "@/hooks/useTypedPhrases";

interface TypedPhraseProps {
  phrases: string[];
  containerRef: RefObject<HTMLElement | null>;
  active: boolean;
}

export default function TypedPhrase({
  phrases,
  containerRef,
  active,
}: TypedPhraseProps) {
  const { displayText, phraseIndex, isTyping, isPhraseComplete, isReducedMotion } =
    useTypedPhrases({
      phrases,
      containerRef,
      active,
      startDelayMs: 1100,
      holdDurationMs: 2400,
    });

  const longestPhrase = phrases.reduce(
    (longest, item) => (item.length > longest.length ? item : longest),
    ""
  );

  if (isReducedMotion) {
    return (
      <span className="relative inline-block italic text-forest-green">
        <span>{phrases[0]}</span>
        <span
          aria-hidden="true"
          className="block h-[1.5px] w-full bg-warm-gold mt-1"
        />
      </span>
    );
  }

  return (
    <span
      aria-hidden="true"
      className="relative inline-grid items-baseline italic text-forest-green max-w-full"
    >
      {/* Ghost sizer reserves exact width/height of longest phrase -> zero layout shift */}
      <span className="col-start-1 row-start-1 invisible select-none whitespace-nowrap">
        {longestPhrase}
      </span>

      {/* Active typed text */}
      <span className="col-start-1 row-start-1 whitespace-nowrap">
        <span>{displayText}</span>
        <span
          className={`inline-block w-[2px] h-[0.82em] bg-forest-green ml-1 align-middle ${
            isTyping ? "opacity-100" : "animate-cursor-blink"
          }`}
        />
      </span>

      {/* Redrawing gold hairline underline when phrase completes */}
      <motion.span
        key={isPhraseComplete ? `underline-${phraseIndex}` : "underline-hidden"}
        initial={{ scaleX: 0 }}
        animate={{ scaleX: isPhraseComplete ? 1 : 0 }}
        transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
        className="col-start-1 row-start-2 h-[1.5px] w-full bg-warm-gold origin-left mt-1"
      />
    </span>
  );
}
