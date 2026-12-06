"use client";

import React, { RefObject } from "react";
import { motion, useReducedMotion } from "framer-motion";
import TypedPhrase from "@/components/home/TypedPhrase";

interface HeroHeadlineProps {
  ready: boolean;
  containerRef: RefObject<HTMLElement | null>;
}

const TYPING_PHRASES = [
  "Natural Wellness",
  "Holistic Healing",
  "Gentle, Personal Care",
];

const LINE_ONE_WORDS = ["Your", "Journey", "Towards"];
const LINE_THREE_WORDS = ["Begins", "Here."];

export default function HeroHeadline({ ready, containerRef }: HeroHeadlineProps) {
  const prefersReducedMotion = useReducedMotion();

  const ease = [0.22, 1, 0.36, 1] as const;

  return (
    <div className="space-y-5 sm:space-y-6">
      {/* Eyebrow + Drawing Gold Hairline (t = 450ms) */}
      <div className="flex items-center space-x-3.5">
        <motion.span
          aria-hidden="true"
          initial={prefersReducedMotion ? { scaleX: 1 } : { scaleX: 0 }}
          animate={ready ? { scaleX: 1 } : { scaleX: 0 }}
          transition={{
            duration: prefersReducedMotion ? 0 : 0.5,
            delay: prefersReducedMotion || !ready ? 0 : 0.45,
            ease,
          }}
          className="h-[1px] w-8 sm:w-10 bg-warm-gold origin-left shrink-0"
        />
        <motion.span
          initial={prefersReducedMotion ? { opacity: 1 } : { opacity: 0, y: 8 }}
          animate={ready ? { opacity: 1, y: 0 } : { opacity: 0, y: 8 }}
          transition={{
            duration: prefersReducedMotion ? 0 : 0.5,
            delay: prefersReducedMotion || !ready ? 0 : 0.45,
            ease,
          }}
          className="text-[11px] sm:text-xs font-medium tracking-[0.22em] uppercase text-forest-deep"
        >
          JAIMINI HOMEOCARE &amp; HEALING CENTRE
        </motion.span>
      </div>

      {/* Editorial Medium 3-Line Headline (t = 550ms, 70ms per word stagger) */}
      <h1
        className="font-heading font-bold text-forest-deep tracking-[-0.02em] leading-[1.08]"
        style={{ fontSize: "clamp(1.65rem, 2.75vw + 0.55rem, 3.35rem)" }}
      >
        {/* Accessible static headline for screen readers */}
        <span className="sr-only">
          Your Journey Towards Natural Wellness Begins Here.
        </span>

        {/* Line 1: Masked upward reveal per word */}
        <span aria-hidden="true" className="block">
          {LINE_ONE_WORDS.map((word, idx) => (
            <span
              key={word}
              className="inline-block overflow-hidden align-bottom mr-[0.26em]"
            >
              <motion.span
                className="inline-block"
                initial={prefersReducedMotion ? { y: 0, opacity: 1 } : { y: "105%", opacity: 0 }}
                animate={
                  ready
                    ? { y: 0, opacity: 1 }
                    : prefersReducedMotion
                    ? { y: 0, opacity: 1 }
                    : { y: "105%", opacity: 0 }
                }
                transition={{
                  duration: prefersReducedMotion ? 0 : 0.64,
                  delay: prefersReducedMotion || !ready ? 0 : 0.55 + idx * 0.07,
                  ease,
                }}
              >
                {word}
              </motion.span>
            </span>
          ))}
        </span>

        {/* Line 2: Typed Phrase (italic in --forest) */}
        <span className="block overflow-hidden my-1 sm:my-1.5">
          <motion.span
            className="inline-block"
            initial={prefersReducedMotion ? { y: 0, opacity: 1 } : { y: "105%", opacity: 0 }}
            animate={
              ready
                ? { y: 0, opacity: 1 }
                : prefersReducedMotion
                ? { y: 0, opacity: 1 }
                : { y: "105%", opacity: 0 }
            }
            transition={{
              duration: prefersReducedMotion ? 0 : 0.64,
              delay: prefersReducedMotion || !ready ? 0 : 0.55 + 3 * 0.07,
              ease,
            }}
          >
            <TypedPhrase
              phrases={TYPING_PHRASES}
              containerRef={containerRef}
              active={ready}
            />
          </motion.span>
        </span>

        {/* Line 3: Masked upward reveal per word */}
        <span aria-hidden="true" className="block">
          {LINE_THREE_WORDS.map((word, idx) => (
            <span
              key={word}
              className="inline-block overflow-hidden align-bottom mr-[0.26em]"
            >
              <motion.span
                className="inline-block"
                initial={prefersReducedMotion ? { y: 0, opacity: 1 } : { y: "105%", opacity: 0 }}
                animate={
                  ready
                    ? { y: 0, opacity: 1 }
                    : prefersReducedMotion
                    ? { y: 0, opacity: 1 }
                    : { y: "105%", opacity: 0 }
                }
                transition={{
                  duration: prefersReducedMotion ? 0 : 0.64,
                  delay: prefersReducedMotion || !ready ? 0 : 0.55 + (4 + idx) * 0.07,
                  ease,
                }}
              >
                {word}
              </motion.span>
            </span>
          ))}
        </span>
      </h1>

      {/* Supporting Copy — framed to read cleanly in 2 balanced lines */}
      <motion.p
        initial={prefersReducedMotion ? { opacity: 1 } : { opacity: 0, y: 10 }}
        animate={ready ? { opacity: 1, y: 0 } : { opacity: 0, y: 10 }}
        transition={{
          duration: prefersReducedMotion ? 0 : 0.6,
          delay: prefersReducedMotion || !ready ? 0 : 1.3,
          ease,
        }}
        className="text-sm sm:text-base text-deep-charcoal/85 leading-relaxed max-w-[50ch] lg:max-w-[52ch]"
      >
        Discover a thoughtful approach to holistic wellbeing, personalized guidance, and compassionate care.
      </motion.p>
    </div>
  );
}
