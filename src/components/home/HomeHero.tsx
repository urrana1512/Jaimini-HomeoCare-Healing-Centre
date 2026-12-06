"use client";

import React, { useRef } from "react";
import Link from "next/link";
import {
  motion,
  MotionConfig,
  useScroll,
  useTransform,
  useReducedMotion,
} from "framer-motion";
import { ChevronRight } from "lucide-react";
import { usePointerParallax } from "@/hooks/usePointerParallax";
import HeroBackdrop from "@/components/home/HeroBackdrop";
import HeroPortrait from "@/components/home/HeroPortrait";
import HeroHeadline from "@/components/home/HeroHeadline";
import MagneticCta from "@/components/home/MagneticCta";
import NamePlate from "@/components/home/NamePlate";
import ScrollCue from "@/components/home/ScrollCue";

interface HomeHeroProps {
  ready?: boolean;
}

const WHATSAPP_CONSULT_URL =
  "https://wa.me/919316356317?text=Hi%20Dr.%20Niyati,%20I%20would%20like%20to%20book%20a%20consultation.";

const EASED_BOTTOM_SCRIM =
  "linear-gradient(to bottom, rgba(248,244,234,0) 0%, rgba(248,244,234,0.04) 12%, rgba(248,244,234,0.10) 24%, rgba(248,244,234,0.18) 36%, rgba(248,244,234,0.29) 48%, rgba(248,244,234,0.42) 60%, rgba(248,244,234,0.58) 72%, rgba(248,244,234,0.74) 82%, rgba(248,244,234,0.88) 91%, #F8F4EA 100%)";

export default function HomeHero({ ready = true }: HomeHeroProps) {
  const heroRef = useRef<HTMLElement>(null);
  const prefersReducedMotion = useReducedMotion();

  const { x: pointerX, y: pointerY, enabled: parallaxEnabled } =
    usePointerParallax(heroRef);

  const { scrollYProgress } = useScroll({
    target: heroRef,
    offset: ["start start", "end start"],
  });

  const contentPointerX = useTransform(pointerX, [-1, 1], [3, -3]);
  const contentPointerY = useTransform(pointerY, [-1, 1], [3, -3]);
  const contentScrollY = useTransform(scrollYProgress, [0, 0.8], [0, -28]);
  const scrollScrimOpacity = useTransform(scrollYProgress, [0, 0.7], [0, 0.45]);

  const ease = [0.22, 1, 0.36, 1] as const;

  return (
    <MotionConfig reducedMotion="user">
      <section
        ref={heroRef}
        aria-label="Jaimini Homeocare & Healing Centre Hero"
        className="relative pt-[112px] sm:pt-[124px] w-full min-h-[100svh] lg:min-h-[96vh] lg:max-h-[1060px] [@media(max-height:520px)_and_(orientation:landscape)]:min-h-0 overflow-hidden bg-ivory flex flex-col justify-between"
      >
        {/* Clinic Interior Architectural Backdrop + Readability Veil */}
        <HeroBackdrop
          ready={ready}
          pointerX={pointerX}
          pointerY={pointerY}
          parallaxEnabled={parallaxEnabled}
          scrollYProgress={scrollYProgress}
        />

        {/* Centered Container capped at 1600px on ultra-wide viewports (>=1920px) */}
        <div className="relative z-20 w-full max-w-[1600px] mx-auto flex-1 flex flex-col justify-between lg:justify-center">
          {/* Desktop Layer: Right-anchored Borderless Portrait */}
          <div className="hidden lg:block">
            <HeroPortrait
              ready={ready}
              pointerX={pointerX}
              pointerY={pointerY}
              parallaxEnabled={parallaxEnabled}
              scrollYProgress={scrollYProgress}
            />
          </div>

          {/* Left Editorial Content Column */}
          <div className="w-full max-w-7xl mx-auto px-6 lg:px-8 pt-4 pb-2 lg:py-16 relative z-20">
            <motion.div
              style={
                !prefersReducedMotion
                  ? {
                      x: parallaxEnabled ? contentPointerX : 0,
                      y: parallaxEnabled ? contentPointerY : contentScrollY,
                    }
                  : undefined
              }
              className="max-w-xl lg:max-w-[52%] space-y-7 text-left"
            >
              <HeroHeadline ready={ready} containerRef={heroRef} />

              {/* Desktop CTAs */}
              <div
                id="hero-ctas-desktop"
                className="hidden lg:flex flex-row items-center gap-4 pt-1"
              >
                <motion.div
                  initial={prefersReducedMotion ? { opacity: 1 } : { opacity: 0, y: 12 }}
                  animate={ready ? { opacity: 1, y: 0 } : { opacity: 0, y: 12 }}
                  transition={{
                    duration: prefersReducedMotion ? 0 : 0.55,
                    delay: prefersReducedMotion || !ready ? 0 : 1.5,
                    ease,
                  }}
                >
                  <MagneticCta
                    href={WHATSAPP_CONSULT_URL}
                    label="Book a Consultation"
                  />
                </motion.div>

                <motion.div
                  initial={prefersReducedMotion ? { opacity: 1 } : { opacity: 0, y: 12 }}
                  animate={ready ? { opacity: 1, y: 0 } : { opacity: 0, y: 12 }}
                  transition={{
                    duration: prefersReducedMotion ? 0 : 0.55,
                    delay: prefersReducedMotion || !ready ? 0 : 1.58,
                    ease,
                  }}
                >
                  <Link
                    href="/services"
                    className="group h-[52px] px-7 rounded-full inline-flex items-center justify-center space-x-2 bg-ivory/85 backdrop-blur-sm hover:bg-white text-forest-deep text-sm font-semibold tracking-[0.01em] border border-forest-green/20 hover:border-forest-green/45 transition-colors duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-forest-green focus-visible:ring-offset-2 focus-visible:ring-offset-ivory"
                  >
                    <span>Explore Our Services</span>
                    <ChevronRight
                      size={16}
                      className="text-forest-green transition-transform duration-200 group-hover:translate-x-[3px]"
                    />
                  </Link>
                </motion.div>
              </div>
            </motion.div>
          </div>

          {/* Mobile & Tablet (< lg): Stacked Borderless Portrait + CTAs */}
          <div className="lg:hidden relative w-full flex flex-col items-center mt-2">
            <HeroPortrait
              ready={ready}
              pointerX={pointerX}
              pointerY={pointerY}
              parallaxEnabled={false}
              scrollYProgress={scrollYProgress}
            />

            {/* Bottom Eased Scrim over lower torso on mobile */}
            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-x-0 bottom-0 h-[52%] z-20"
              style={{ background: EASED_BOTTOM_SCRIM }}
            />

            {/* Mobile CTAs */}
            <div
              id="hero-ctas-mobile"
              className="relative z-30 -mt-28 sm:-mt-32 w-full max-w-xl mx-auto px-6 pb-[max(2rem,env(safe-area-inset-bottom))]"
            >
              <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-3">
                <motion.div
                  initial={prefersReducedMotion ? { opacity: 1 } : { opacity: 0, y: 12 }}
                  animate={ready ? { opacity: 1, y: 0 } : { opacity: 0, y: 12 }}
                  transition={{
                    duration: prefersReducedMotion ? 0 : 0.55,
                    delay: prefersReducedMotion || !ready ? 0 : 1.5,
                    ease,
                  }}
                >
                  <MagneticCta
                    href={WHATSAPP_CONSULT_URL}
                    label="Book a Consultation"
                    className="w-full sm:w-auto"
                  />
                </motion.div>

                <motion.div
                  initial={prefersReducedMotion ? { opacity: 1 } : { opacity: 0, y: 12 }}
                  animate={ready ? { opacity: 1, y: 0 } : { opacity: 0, y: 12 }}
                  transition={{
                    duration: prefersReducedMotion ? 0 : 0.55,
                    delay: prefersReducedMotion || !ready ? 0 : 1.58,
                    ease,
                  }}
                >
                  <Link
                    href="/services"
                    className="group w-full sm:w-auto h-12 px-7 rounded-full inline-flex items-center justify-center space-x-2 bg-cream-white/95 hover:bg-white text-forest-deep text-sm font-semibold tracking-[0.01em] border border-forest-green/25 transition-colors duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-forest-green focus-visible:ring-offset-2 focus-visible:ring-offset-ivory"
                  >
                    <span>Explore Our Services</span>
                    <ChevronRight
                      size={16}
                      className="text-forest-green transition-transform duration-200 group-hover:translate-x-[3px]"
                    />
                  </Link>
                </motion.div>
              </div>
            </div>
          </div>

          {/* Name Plate near portrait */}
          <NamePlate ready={ready} />
        </div>

        {/* Scroll Cue */}
        <ScrollCue ready={ready} />

        {/* Desktop 10-Stop Eased Bottom Fade + Scroll-Linked Intensifier */}
        <div
          aria-hidden="true"
          className="hidden lg:block pointer-events-none absolute inset-x-0 bottom-0 h-[30%] max-h-[280px] z-20"
          style={{ background: EASED_BOTTOM_SCRIM }}
        />
        {!prefersReducedMotion && (
          <motion.div
            aria-hidden="true"
            style={{ opacity: scrollScrimOpacity }}
            className="hidden lg:block pointer-events-none absolute inset-x-0 bottom-0 h-[34%] max-h-[320px] z-20 bg-gradient-to-t from-[#F8F4EA] via-[#F8F4EA]/70 to-transparent"
          />
        )}
      </section>
    </MotionConfig>
  );
}
