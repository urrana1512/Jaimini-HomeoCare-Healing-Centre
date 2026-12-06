"use client";

import React, { useState, useEffect, useCallback } from "react";
import Image from "next/image";
import { motion, AnimatePresence, useReducedMotion } from "framer-motion";
import { Sparkles, ArrowRight, ChevronLeft, ChevronRight } from "lucide-react";

export interface CrystalHeroSlide {
  id: string;
  crystal: string;
  heading: string;
  association: string;
  description: string;
  details: {
    form: string;
    origin: string;
    tradition: string;
  };
  image: string;
  ctaText: string;
  ctaHref: string;
}

const HERO_SLIDES: CrystalHeroSlide[] = [
  {
    id: "amethyst",
    crystal: "Amethyst",
    heading: "Amethyst — Tranquil Violet Clarity",
    association: "Crown & Third Eye • Stillness & Reflection",
    description:
      "Deep violet natural quartz cherished across contemplative traditions for quiet evening reflection, mindful stillness, and a serene personal atmosphere.",
    details: {
      form: "Raw Clusters & Polished Bracelets",
      origin: "Uruguay & Brazil",
      tradition: "Symbol of Serenity & Awareness",
    },
    image: "/images/crystals/amethyst.jpg",
    ctaText: "Explore Crystal",
    ctaHref: "#catalog",
  },
  {
    id: "rose-quartz",
    crystal: "Rose Quartz",
    heading: "Rose Quartz — Gentle Heart Resonance",
    association: "Heart Center • Warmth & Compassion",
    description:
      "Luminous blush-pink stone traditionally associated with gentle warmth, emotional poise, and nurturing harmonious relationships in daily life.",
    details: {
      form: "Tumbled Stones & Bead Jewelry",
      origin: "Madagascar",
      tradition: "Symbol of Empathy & Tenderness",
    },
    image: "/images/crystals/rose-quartz.jpg",
    ctaText: "Discover Collection",
    ctaHref: "#catalog",
  },
  {
    id: "clear-quartz",
    crystal: "Clear Quartz",
    heading: "Clear Quartz — Pure Prismatic Focus",
    association: "All Centers • Clarity & Intention",
    description:
      "Crystalline rock quartz prized for its luminous transparency and geometric symmetry, symbolizing clear thought and focused intention-setting.",
    details: {
      form: "Natural Points & Faceted Spheres",
      origin: "Himalayas & Brazil",
      tradition: "Symbol of Clarity & Balance",
    },
    image: "/images/crystals/clear-quartz.jpg",
    ctaText: "Explore Crystal",
    ctaHref: "#catalog",
  },
  {
    id: "black-tourmaline",
    crystal: "Black Tourmaline",
    heading: "Black Tourmaline — Grounded Composure",
    association: "Root Grounding • Stability & Presence",
    description:
      "Richly striated dark mineral traditionally valued for steady grounding, calm workspace boundaries, and anchored presence throughout busy days.",
    details: {
      form: "Raw Pillars & Beaded Bracelets",
      origin: "Brazil & India",
      tradition: "Symbol of Grounding & Steadiness",
    },
    image: "/images/crystals/black-tourmaline.jpg",
    ctaText: "Discover Collection",
    ctaHref: "#catalog",
  },
  {
    id: "citrine",
    crystal: "Citrine",
    heading: "Citrine — Radiant Solar Vitality",
    association: "Solar Plexus • Optimism & Momentum",
    description:
      "Warm honey-gold quartz traditionally connected with bright creative momentum, confident self-expression, and an uplifting daily outlook.",
    details: {
      form: "Natural Points & Gold-Tone Beads",
      origin: "Minas Gerais, Brazil",
      tradition: "Symbol of Warmth & Prosperity",
    },
    image: "/images/crystals/citrine.jpg",
    ctaText: "Explore Crystal",
    ctaHref: "#catalog",
  },
];

const AUTOPLAY_INTERVAL_MS = 5000;

export default function CrystalHeroCarousel() {
  const [activeIndex, setActiveIndex] = useState(0);
  const [isHovered, setIsHovered] = useState(false);
  const prefersReducedMotion = useReducedMotion();

  const activeSlide = HERO_SLIDES[activeIndex];

  const goToSlide = useCallback((index: number) => {
    setActiveIndex((index + HERO_SLIDES.length) % HERO_SLIDES.length);
  }, []);

  const handlePrev = useCallback(() => {
    setActiveIndex((prev) => (prev - 1 + HERO_SLIDES.length) % HERO_SLIDES.length);
  }, []);

  const handleNext = useCallback(() => {
    setActiveIndex((prev) => (prev + 1) % HERO_SLIDES.length);
  }, []);

  useEffect(() => {
    if (isHovered) return;

    const timer = setInterval(() => {
      setActiveIndex((prev) => (prev + 1) % HERO_SLIDES.length);
    }, AUTOPLAY_INTERVAL_MS);

    return () => clearInterval(timer);
  }, [isHovered, activeIndex]);

  return (
    <section
      aria-label="Featured Crystal Showcase Carousel"
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
      onFocusCapture={() => setIsHovered(true)}
      onBlurCapture={() => setIsHovered(false)}
      className="relative w-full overflow-hidden bg-[#061c15] text-cream-white"
    >
      {/* Stacked Cross-Fading Background Images */}
      <div className="relative min-h-[640px] sm:min-h-[700px] lg:min-h-[760px] w-full flex flex-col justify-between">
        <div className="absolute inset-0 z-0 pointer-events-none select-none">
          {HERO_SLIDES.map((slide, idx) => {
            const isActive = idx === activeIndex;
            return (
              <div
                key={slide.id}
                aria-hidden={!isActive}
                className={`absolute inset-0 transition-opacity duration-700 ease-in-out ${
                  isActive ? "opacity-100" : "opacity-0"
                }`}
              >
                <Image
                  src={slide.image}
                  alt={`${slide.crystal} crystal photography`}
                  fill
                  priority={idx === 0}
                  sizes="100vw"
                  className={`object-cover object-center transition-transform ease-out ${
                    prefersReducedMotion
                      ? ""
                      : isActive
                      ? "scale-[1.03] duration-[5500ms]"
                      : "scale-100 duration-700"
                  }`}
                />
              </div>
            );
          })}

          {/* Editorial Scrim / Gradient Overlays for Crisp Readability */}
          <div className="absolute inset-0 bg-gradient-to-r from-[#051811]/95 via-[#072219]/75 to-[#051811]/25 hidden lg:block" />
          <div className="absolute inset-0 bg-gradient-to-t from-[#051811]/95 via-[#072219]/75 to-[#051811]/35 lg:hidden" />
          <div
            className="absolute inset-x-0 bottom-0 h-28 sm:h-32"
            style={{
              background:
                "linear-gradient(to bottom, rgba(248,244,234,0) 0%, rgba(248,244,234,0.25) 45%, rgba(248,244,234,0.72) 80%, #F8F4EA 100%)",
            }}
          />
        </div>

        {/* Left & Right Aesthetic Navigation Arrows */}
        <button
          type="button"
          onClick={handlePrev}
          aria-label="Previous crystal slide"
          className="absolute left-3 sm:left-5 lg:left-6 top-1/2 -translate-y-1/2 z-30 w-10 h-10 md:w-11 md:h-11 rounded-full bg-black/35 hover:bg-warm-gold text-cream-white hover:text-deep-charcoal backdrop-blur-md border border-white/20 hover:border-warm-gold shadow-premium-medium flex items-center justify-center transition-all duration-300 hover:scale-105 cursor-pointer group"
        >
          <ChevronLeft size={19} className="group-hover:-translate-x-0.5 transition-transform" />
        </button>

        <button
          type="button"
          onClick={handleNext}
          aria-label="Next crystal slide"
          className="absolute right-3 sm:right-5 lg:right-6 top-1/2 -translate-y-1/2 z-30 w-10 h-10 md:w-11 md:h-11 rounded-full bg-black/35 hover:bg-warm-gold text-cream-white hover:text-deep-charcoal backdrop-blur-md border border-white/20 hover:border-warm-gold shadow-premium-medium flex items-center justify-center transition-all duration-300 hover:scale-105 cursor-pointer group"
        >
          <ChevronRight size={19} className="group-hover:translate-x-0.5 transition-transform" />
        </button>

        {/* Main Editorial Content Container */}
        <div className="relative z-10 max-w-7xl w-full mx-auto px-14 sm:px-20 lg:px-24 pt-32 pb-12 lg:pt-36 lg:pb-24 flex-1 flex flex-col justify-center">
          <div className="max-w-2xl">
            <AnimatePresence mode="wait">
              <motion.div
                key={activeSlide.id}
                initial={prefersReducedMotion ? { opacity: 0 } : { opacity: 0, y: 14 }}
                animate={prefersReducedMotion ? { opacity: 1 } : { opacity: 1, y: 0 }}
                exit={prefersReducedMotion ? { opacity: 0 } : { opacity: 0, y: -8 }}
                transition={{ duration: prefersReducedMotion ? 0.2 : 0.45, ease: "easeOut" }}
                className="space-y-6"
              >
                {/* Slide Number + Symbolic Eyebrow */}
                <div className="flex flex-wrap items-center gap-3">
                  <span className="text-[11px] font-mono tracking-[0.22em] text-warm-gold font-semibold">
                    0{activeIndex + 1} / 0{HERO_SLIDES.length}
                  </span>
                  <span className="h-3 w-px bg-white/25" />
                  <span className="inline-flex items-center space-x-2 px-3.5 py-1 rounded-full bg-white/10 backdrop-blur-md border border-white/15 text-[11px] font-semibold tracking-wide text-warm-gold">
                    <Sparkles size={12} />
                    <span>{activeSlide.association}</span>
                  </span>
                </div>

                {/* Editorial Heading */}
                <h1 className="font-heading text-3xl sm:text-4xl md:text-5xl lg:text-[3.35rem] font-bold text-white leading-[1.12] tracking-tight">
                  {activeSlide.heading}
                </h1>

                {/* Description */}
                <p className="text-xs sm:text-sm md:text-base text-cream-white/85 leading-relaxed max-w-xl font-light">
                  {activeSlide.description}
                </p>

                {/* Product Details / Symbolic Associations */}
                <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 pt-2 border-t border-white/15 max-w-xl">
                  <div>
                    <span className="text-[10px] uppercase tracking-widest text-sage-green/80 block">
                      Forms
                    </span>
                    <span className="text-xs font-medium text-cream-white">
                      {activeSlide.details.form}
                    </span>
                  </div>
                  <div>
                    <span className="text-[10px] uppercase tracking-widest text-sage-green/80 block">
                      Origin
                    </span>
                    <span className="text-xs font-medium text-cream-white">
                      {activeSlide.details.origin}
                    </span>
                  </div>
                  <div>
                    <span className="text-[10px] uppercase tracking-widest text-sage-green/80 block">
                      Association
                    </span>
                    <span className="text-xs font-medium text-warm-gold">
                      {activeSlide.details.tradition}
                    </span>
                  </div>
                </div>

                {/* Primary CTA */}
                <div className="flex flex-wrap items-center gap-3 pt-2">
                  <a
                    href={activeSlide.ctaHref}
                    className="inline-flex items-center space-x-2.5 px-7 py-3.5 rounded-full bg-warm-gold hover:bg-warm-gold/90 text-deep-charcoal text-xs font-bold tracking-wider uppercase shadow-premium-medium transition-all hover:scale-[1.02] cursor-pointer"
                  >
                    <span>{activeSlide.ctaText}</span>
                    <ArrowRight size={15} />
                  </a>
                </div>
              </motion.div>
            </AnimatePresence>
          </div>
        </div>

        {/* Bottom-Right Overlay Thumbnail Navigation */}
        <div className="relative z-20 px-6 pb-6 lg:p-0 lg:absolute lg:bottom-8 lg:right-8 max-w-full">
          <div
            role="tablist"
            aria-label="Crystal slide thumbnails"
            className="flex items-center gap-2 sm:gap-2.5 bg-black/45 backdrop-blur-md border border-white/15 rounded-2xl p-2 shadow-2xl overflow-x-auto no-scrollbar max-w-full"
          >
            {HERO_SLIDES.map((slide, idx) => {
              const isActive = idx === activeIndex;
              return (
                <button
                  key={slide.id}
                  type="button"
                  role="tab"
                  aria-selected={isActive}
                  aria-label={`View ${slide.crystal} slide`}
                  onClick={() => goToSlide(idx)}
                  className={`group relative shrink-0 rounded-xl overflow-hidden transition-all duration-300 cursor-pointer text-left focus:outline-none focus-visible:ring-2 focus-visible:ring-warm-gold ${
                    isActive
                      ? "w-20 h-14 sm:w-24 sm:h-16 border-2 border-warm-gold shadow-[0_0_16px_rgba(212,175,55,0.45)] scale-[1.03] opacity-100"
                      : "w-16 h-12 sm:w-20 sm:h-14 border border-white/20 opacity-65 hover:opacity-100 hover:border-white/50"
                  }`}
                >
                  <Image
                    src={slide.image}
                    alt={slide.crystal}
                    fill
                    sizes="96px"
                    className="object-cover transition-transform duration-500 group-hover:scale-105"
                  />
                  <div
                    className={`absolute inset-0 bg-gradient-to-t from-black/85 via-black/20 to-transparent transition-opacity ${
                      isActive ? "opacity-90" : "opacity-70 group-hover:opacity-90"
                    }`}
                  />
                  <span
                    className={`absolute bottom-1 left-1.5 right-1.5 text-[9px] sm:text-[10px] font-semibold truncate leading-tight ${
                      isActive ? "text-warm-gold" : "text-cream-white/90"
                    }`}
                  >
                    {slide.crystal}
                  </span>
                </button>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
