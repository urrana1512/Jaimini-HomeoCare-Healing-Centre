"use client";

import React from "react";
import { motion, MotionValue, useTransform, useReducedMotion } from "framer-motion";

interface HeroPortraitProps {
  ready: boolean;
  pointerX: MotionValue<number>;
  pointerY: MotionValue<number>;
  parallaxEnabled: boolean;
  scrollYProgress: MotionValue<number>;
}

export default function HeroPortrait({
  ready,
  pointerX,
  pointerY,
  parallaxEnabled,
  scrollYProgress,
}: HeroPortraitProps) {
  const prefersReducedMotion = useReducedMotion();

  const portraitPointerX = useTransform(pointerX, [-1, 1], [8, -8]);
  const portraitPointerY = useTransform(pointerY, [-1, 1], [6, -6]);
  const portraitScrollY = useTransform(scrollYProgress, [0, 0.7], ["0%", "-4%"]);
  const portraitOpacity = useTransform(scrollYProgress, [0, 0.7], [1, 0.85]);

  return (
    <motion.div
      style={
        !prefersReducedMotion
          ? {
              y: portraitScrollY,
              opacity: portraitOpacity,
            }
          : undefined
      }
      className="relative lg:absolute lg:inset-y-0 lg:right-0 lg:w-[48%] xl:w-[46%] max-w-[760px] flex items-end justify-center lg:justify-end pointer-events-none select-none z-10"
    >
      <motion.div
        initial={prefersReducedMotion ? { opacity: 1 } : { opacity: 0, y: 20 }}
        animate={
          ready
            ? { opacity: 1, y: 0 }
            : prefersReducedMotion
            ? { opacity: 1 }
            : { opacity: 0, y: 20 }
        }
        transition={{
          duration: prefersReducedMotion ? 0 : 0.95,
          delay: prefersReducedMotion || !ready ? 0 : 0.15,
          ease: [0.22, 1, 0.36, 1],
        }}
        style={
          parallaxEnabled
            ? { x: portraitPointerX, y: portraitPointerY }
            : undefined
        }
        className="relative w-[92vw] max-w-[400px] sm:max-w-[440px] md:max-w-[470px] lg:w-auto lg:max-w-none lg:h-[90%] xl:h-[92%] flex items-end justify-center lg:mr-[2%] xl:mr-[4%] [@media(max-height:520px)_and_(orientation:landscape)]:max-w-[280px]"
      >
        {/* Borderless Transparent AVIF -> WebP Cutout Portrait (alpha feather & bottom fade baked cleanly into pixels) */}
        <picture className="block h-full w-auto max-w-full">
          <source
            type="image/avif"
            srcSet="/images/doctor/hero-portrait-640.avif 640w, /images/doctor/hero-portrait-960.avif 960w, /images/doctor/hero-portrait-1440.avif 1440w, /images/doctor/hero-portrait-1920.avif 1920w"
            sizes="(max-width: 767px) 92vw, (max-width: 1279px) 470px, 46vw"
          />
          <source
            type="image/webp"
            srcSet="/images/doctor/hero-portrait-640.webp 640w, /images/doctor/hero-portrait-960.webp 960w, /images/doctor/hero-portrait-1440.webp 1440w, /images/doctor/hero-portrait-1920.webp 1920w"
            sizes="(max-width: 767px) 92vw, (max-width: 1279px) 470px, 46vw"
          />
          <img
            src="/images/doctor/hero-portrait-fallback.jpg"
            alt="Dr. Niyati Rana, homeopathic practitioner and healer"
            fetchPriority="high"
            decoding="async"
            style={{ objectPosition: "50% 18%" }}
            className="w-auto h-full max-h-full object-contain border-0 outline-none shadow-none bg-transparent"
          />
        </picture>
      </motion.div>
    </motion.div>
  );
}
