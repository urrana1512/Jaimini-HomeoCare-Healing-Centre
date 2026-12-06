"use client";

import React from "react";
import { motion, MotionValue, useTransform, useReducedMotion } from "framer-motion";

interface HeroBackdropProps {
  ready: boolean;
  pointerX: MotionValue<number>;
  pointerY: MotionValue<number>;
  parallaxEnabled: boolean;
  scrollYProgress: MotionValue<number>;
}

export default function HeroBackdrop({
  ready,
  pointerX,
  pointerY,
  parallaxEnabled,
  scrollYProgress,
}: HeroBackdropProps) {
  const prefersReducedMotion = useReducedMotion();

  const photoX = useTransform(pointerX, [-1, 1], [-10, 10]);
  const photoY = useTransform(pointerY, [-1, 1], [-6, 6]);
  const photoScrollY = useTransform(scrollYProgress, [0, 1], [0, 36]);

  return (
    <motion.div
      aria-hidden="true"
      initial={{ opacity: 0 }}
      animate={{ opacity: ready ? 1 : 0 }}
      transition={{ duration: prefersReducedMotion ? 0 : 0.7, ease: [0.22, 1, 0.36, 1] }}
      className="absolute inset-0 pointer-events-none select-none overflow-hidden"
    >
      {/* 1. Warm Ivory Paper Base */}
      <div className="absolute inset-0 bg-ivory" />

      {/* 2. Serene Sunlit Holistic Clinic Architectural Backdrop (subtle bokeh depth) */}
      <motion.div
        style={
          parallaxEnabled
            ? { x: photoX, y: photoY }
            : !prefersReducedMotion
            ? { y: photoScrollY }
            : undefined
        }
        className="absolute -inset-4"
      >
        <picture className="block w-full h-full">
          <source
            type="image/avif"
            srcSet="/images/clinic-hero-1280.avif 1280w, /images/clinic-hero-1920.avif 1920w"
            sizes="100vw"
          />
          <source
            type="image/webp"
            srcSet="/images/clinic-hero-1280.webp 1280w, /images/clinic-hero-1920.webp 1920w"
            sizes="100vw"
          />
          <img
            src="/images/clinic-hero-fallback.jpg"
            alt=""
            decoding="async"
            className="w-full h-full object-cover object-center scale-[1.03] opacity-90"
          />
        </picture>
      </motion.div>

      {/* 3. Soft Ivory Readability Veil on Left + Warm Champagne Ambient Mist */}
      <div
        className="hidden lg:block absolute inset-0"
        style={{
          background:
            "linear-gradient(92deg, rgba(248,244,234,0.92) 0%, rgba(248,244,234,0.82) 36%, rgba(248,244,234,0.36) 62%, rgba(248,244,234,0.08) 100%)",
        }}
      />
      <div
        className="lg:hidden absolute inset-0"
        style={{
          background:
            "linear-gradient(180deg, rgba(248,244,234,0.88) 0%, rgba(248,244,234,0.72) 48%, rgba(248,244,234,0.22) 100%)",
        }}
      />

      {/* Subtle Paper Texture Overlay */}
      <div className="absolute inset-0 paper-grain" />

      {/* 4. Subtle Vertical Location Micro-Detail (XL+ only) */}
      <div className="hidden xl:flex [@media(max-height:520px)_and_(orientation:landscape)]:hidden absolute left-7 top-1/2 -translate-y-1/2 flex-col items-center space-y-4 z-20">
        <span className="w-px h-14 bg-warm-gold/75" />
        <span
          className="text-[10px] font-medium tracking-[0.28em] uppercase text-gold-text/85"
          style={{ writingMode: "vertical-rl", transform: "rotate(180deg)" }}
        >
          Ahmedabad, Gujarat
        </span>
        <span className="w-px h-8 bg-warm-gold/45" />
      </div>
    </motion.div>
  );
}
