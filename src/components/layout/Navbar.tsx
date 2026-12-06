"use client";

import React, { useState, useEffect, useRef, useCallback } from "react";
import dynamic from "next/dynamic";
import Link from "next/link";
import Image from "next/image";
import { usePathname } from "next/navigation";
import { motion, AnimatePresence, useScroll } from "framer-motion";
import { useScrolled } from "@/hooks/useScrolled";
import NavLinks from "@/components/layout/Navbar/NavLinks";
import MagneticCta from "@/components/home/MagneticCta";

const ServicesPanel = dynamic(
  () => import("@/components/layout/Navbar/ServicesPanel"),
  { ssr: false }
);

const MobileSheet = dynamic(
  () => import("@/components/layout/Navbar/MobileSheet"),
  { ssr: false }
);

const WHATSAPP_CONSULT_URL =
  "https://wa.me/919316356317?text=Hi%20Dr.%20Niyati,%20I%20would%20like%20to%20book%20a%20consultation.";

interface NavbarProps {
  /** Future-ready slot for store routes (e.g. cart / account icons) */
  rightSlot?: React.ReactNode;
}

export default function Navbar({ rightSlot }: NavbarProps) {
  const pathname = usePathname();
  const isHome = pathname === "/";
  const scrolled = useScrolled(24);
  const isSolid = !isHome || scrolled;

  const [servicesOpen, setServicesOpen] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);

  const navWrapperRef = useRef<HTMLDivElement>(null);
  const servicesButtonRef = useRef<HTMLButtonElement>(null);
  const mobileTriggerRef = useRef<HTMLButtonElement>(null);
  const intentTimerRef = useRef<ReturnType<typeof setTimeout> | null>(null);
  const closeTimerRef = useRef<ReturnType<typeof setTimeout> | null>(null);

  const { scrollYProgress } = useScroll();

  const clearTimers = useCallback(() => {
    if (intentTimerRef.current) {
      clearTimeout(intentTimerRef.current);
      intentTimerRef.current = null;
    }
    if (closeTimerRef.current) {
      clearTimeout(closeTimerRef.current);
      closeTimerRef.current = null;
    }
  }, []);

  const handleServicesEnter = useCallback(() => {
    clearTimers();
    intentTimerRef.current = setTimeout(() => {
      setServicesOpen(true);
    }, 120);
  }, [clearTimers]);

  const handleServicesLeave = useCallback(() => {
    clearTimers();
    closeTimerRef.current = setTimeout(() => {
      setServicesOpen(false);
    }, 160);
  }, [clearTimers]);

  const handleServicesToggle = useCallback(() => {
    clearTimers();
    setServicesOpen((prev) => !prev);
  }, [clearTimers]);

  const closeServicesPanel = useCallback(() => {
    clearTimers();
    setServicesOpen(false);
  }, [clearTimers]);

  useEffect(() => {
    const rafId = requestAnimationFrame(() => {
      setServicesOpen(false);
      setMobileOpen(false);
    });
    return () => cancelAnimationFrame(rafId);
  }, [pathname]);

  useEffect(() => {
    if (!servicesOpen) return;

    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        setServicesOpen(false);
        servicesButtonRef.current?.focus();
      }
    };

    const handlePointerDown = (e: PointerEvent) => {
      if (
        navWrapperRef.current &&
        !navWrapperRef.current.contains(e.target as Node)
      ) {
        setServicesOpen(false);
      }
    };

    const handleFocusIn = (e: FocusEvent) => {
      if (
        navWrapperRef.current &&
        !navWrapperRef.current.contains(e.target as Node)
      ) {
        setServicesOpen(false);
      }
    };

    document.addEventListener("keydown", handleKeyDown);
    document.addEventListener("pointerdown", handlePointerDown);
    document.addEventListener("focusin", handleFocusIn);

    return () => {
      document.removeEventListener("keydown", handleKeyDown);
      document.removeEventListener("pointerdown", handlePointerDown);
      document.removeEventListener("focusin", handleFocusIn);
    };
  }, [servicesOpen]);

  useEffect(() => clearTimers, [clearTimers]);

  return (
    <>
      {/* Accessible Skip-to-Content Link */}
      <a
        href="#main-content"
        className="sr-only focus:not-sr-only focus:fixed focus:top-3 focus:left-3 focus:z-[100] focus:px-4 focus:py-2 focus:rounded-full focus:bg-forest-green focus:text-ivory focus:text-xs focus:font-semibold focus:shadow-lg"
      >
        Skip to content
      </a>

      <div
        ref={navWrapperRef}
        style={{ "--nav-h": isSolid ? "82px" : "88px" } as React.CSSProperties}
      >
        {/* Centered Floating Glassmorphism Pill Navbar */}
        <header className="fixed top-3 sm:top-4 left-0 right-0 z-50 px-3 sm:px-6 pointer-events-none">
          <div
            className={`pointer-events-auto relative mx-auto max-w-6xl rounded-full overflow-hidden transition-all duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] ${
              isSolid
                ? "bg-ivory/78 backdrop-blur-2xl border border-forest-green/15 shadow-[0_14px_40px_rgba(7,61,45,0.12),inset_0_1px_0_rgba(255,255,255,0.85)]"
                : "bg-ivory/58 backdrop-blur-xl border border-white/65 shadow-[0_10px_32px_rgba(7,61,45,0.08),inset_0_1px_0_rgba(255,255,255,0.75)]"
            }`}
          >
            <div
              className={`px-4 sm:px-6 lg:px-7 flex items-center justify-between gap-3 transition-[padding] duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] ${
                isSolid ? "py-2" : "py-2.5 sm:py-3"
              }`}
            >
              {/* Brand Logo */}
              <Link
                href="/"
                className="group flex items-center space-x-2.5 shrink-0 rounded-full focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-forest-green focus-visible:ring-offset-2 focus-visible:ring-offset-ivory"
              >
                <div className="relative w-9 h-9 sm:w-10 sm:h-10 flex-shrink-0">
                  <Image
                    src="/images/jaimini_logo.png?v=2"
                    alt="Jaimini Homeocare Logo"
                    fill
                    sizes="40px"
                    unoptimized
                    className="object-contain"
                  />
                </div>
                <div className="flex flex-col text-left">
                  <span className="font-heading text-sm sm:text-base md:text-[17px] font-bold text-forest-deep tracking-wide leading-tight">
                    Jaimini Homeocare
                  </span>
                  <span className="text-[8px] sm:text-[9px] font-accent tracking-[0.2em] uppercase text-gold-text">
                    &amp; Healing Centre
                  </span>
                </div>
              </Link>

              {/* Desktop Primary Navigation (centered tabs without Crystals or Phone number) */}
              <nav aria-label="Primary" className="hidden lg:flex items-center justify-center">
                <NavLinks
                  pathname={pathname}
                  servicesOpen={servicesOpen}
                  servicesButtonRef={servicesButtonRef}
                  onServicesMouseEnter={handleServicesEnter}
                  onServicesMouseLeave={handleServicesLeave}
                  onServicesToggle={handleServicesToggle}
                />
              </nav>

              {/* Desktop Right Cluster: Future Store Slot + CTA */}
              <div className="hidden lg:flex items-center space-x-3 shrink-0">
                {rightSlot}

                <MagneticCta
                  href={WHATSAPP_CONSULT_URL}
                  label="Book Consultation"
                  compact
                />
              </div>

              {/* Mobile Right Cluster */}
              <div className="flex items-center space-x-2 lg:hidden">
                <a
                  href={WHATSAPP_CONSULT_URL}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="px-4 h-9 rounded-full bg-forest-green hover:bg-forest-deep text-ivory text-xs font-semibold inline-flex items-center transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-forest-green"
                >
                  Book
                </a>

                <button
                  ref={mobileTriggerRef}
                  type="button"
                  onClick={() => setMobileOpen((prev) => !prev)}
                  aria-label={mobileOpen ? "Close menu" : "Open menu"}
                  aria-expanded={mobileOpen}
                  className="w-10 h-10 rounded-full flex flex-col items-center justify-center space-y-[5px] text-forest-deep hover:bg-champagne/40 transition-colors cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-forest-green"
                >
                  <span
                    className={`block w-5 h-[1.5px] bg-current transition-transform duration-300 ${
                      mobileOpen ? "translate-y-[3.25px] rotate-45" : ""
                    }`}
                  />
                  <span
                    className={`block w-5 h-[1.5px] bg-current transition-transform duration-300 ${
                      mobileOpen ? "-translate-y-[3.25px] -rotate-45" : ""
                    }`}
                  />
                </button>
              </div>
            </div>

            {/* Subtle 2px Gold Scroll-Progress Line along pill bottom edge */}
            <motion.div
              aria-hidden="true"
              style={{ scaleX: scrollYProgress }}
              className="absolute bottom-0 left-6 right-6 h-[2px] bg-warm-gold/80 origin-left pointer-events-none rounded-full"
            />
          </div>
        </header>

        {/* Lazy-loaded Desktop Services Mega-Panel */}
        <AnimatePresence>
          {servicesOpen && (
            <ServicesPanel
              onClose={closeServicesPanel}
              onMouseEnter={handleServicesEnter}
              onMouseLeave={handleServicesLeave}
            />
          )}
        </AnimatePresence>

        {/* Lazy-loaded Mobile Right-Hand Sheet */}
        <AnimatePresence>
          {mobileOpen && (
            <MobileSheet
              pathname={pathname}
              triggerRef={mobileTriggerRef}
              onClose={() => setMobileOpen(false)}
            />
          )}
        </AnimatePresence>
      </div>
    </>
  );
}
