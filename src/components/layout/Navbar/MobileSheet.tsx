"use client";

import React, { useState, useEffect, useRef } from "react";
import Link from "next/link";
import Image from "next/image";
import { motion, AnimatePresence, useReducedMotion } from "framer-motion";
import { X, ChevronDown, Phone, MapPin, ArrowRight } from "lucide-react";
import { FaWhatsapp } from "react-icons/fa";
import { PRIMARY_NAV_ITEMS } from "@/components/layout/Navbar/NavLinks";

const MOBILE_SERVICES = [
  { name: "All Healing Services", href: "/services" },
  { name: "Homeopathy Consultation", href: "/services/homeopathy" },
  { name: "Reiki Healing", href: "/services/reiki-healing" },
  { name: "Lama Fera Healing", href: "/services/lama-fera" },
  { name: "Tarot Card Reading", href: "/services/tarot-reading" },
  { name: "Crystal Products", href: "/services/crystal-products" },
];

const WHATSAPP_CONSULT_URL =
  "https://wa.me/919316356317?text=Hi%20Dr.%20Niyati,%20I%20would%20like%20to%20book%20a%20consultation.";

interface MobileSheetProps {
  pathname: string;
  triggerRef: React.RefObject<HTMLButtonElement | null>;
  onClose: () => void;
}

export default function MobileSheet({
  pathname,
  triggerRef,
  onClose,
}: MobileSheetProps) {
  const prefersReducedMotion = useReducedMotion();
  const sheetRef = useRef<HTMLElement>(null);
  const closeButtonRef = useRef<HTMLButtonElement>(null);
  const [servicesExpanded, setServicesExpanded] = useState(false);

  // Body scroll lock, Escape handler, Focus Trap, and Focus Restore on unmount
  useEffect(() => {
    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    closeButtonRef.current?.focus();

    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        e.preventDefault();
        onClose();
        return;
      }

      if (e.key === "Tab" && sheetRef.current) {
        const focusable = sheetRef.current.querySelectorAll<HTMLElement>(
          'a[href], button:not([disabled]), [tabindex]:not([tabindex="-1"])'
        );
        if (focusable.length === 0) return;
        const first = focusable[0];
        const last = focusable[focusable.length - 1];

        if (e.shiftKey && document.activeElement === first) {
          e.preventDefault();
          last.focus();
        } else if (!e.shiftKey && document.activeElement === last) {
          e.preventDefault();
          first.focus();
        }
      }
    };

    document.addEventListener("keydown", handleKeyDown);
    const triggerEl = triggerRef.current;

    return () => {
      document.body.style.overflow = previousOverflow;
      document.removeEventListener("keydown", handleKeyDown);
      triggerEl?.focus();
    };
  }, [onClose, triggerRef]);

  return (
    <div className="fixed inset-0 z-50 lg:hidden">
      {/* Backdrop Scrim */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        exit={{ opacity: 0 }}
        transition={{ duration: prefersReducedMotion ? 0 : 0.22 }}
        onClick={onClose}
        className="fixed inset-0 bg-deep-charcoal/35 backdrop-blur-[2px]"
        aria-hidden="true"
      />

      {/* Right-Hand Sheet: min(86vw, 380px) */}
      <motion.aside
        ref={sheetRef}
        role="dialog"
        aria-modal="true"
        aria-label="Mobile Navigation"
        initial={prefersReducedMotion ? { opacity: 0 } : { x: "100%" }}
        animate={prefersReducedMotion ? { opacity: 1 } : { x: 0 }}
        exit={prefersReducedMotion ? { opacity: 0 } : { x: "100%" }}
        transition={{
          duration: prefersReducedMotion ? 0.12 : 0.3,
          ease: [0.22, 1, 0.36, 1],
        }}
        className="fixed top-0 right-0 bottom-0 w-[min(86vw,380px)] bg-ivory border-l border-forest-green/12 shadow-2xl flex flex-col justify-between overflow-y-auto"
      >
        <div>
          {/* Sheet Header */}
          <div className="flex items-center justify-between px-6 h-[72px] border-b border-forest-green/10">
            <Link
              href="/"
              onClick={onClose}
              className="flex items-center space-x-2.5"
            >
              <div className="relative w-8 h-8 flex-shrink-0">
                <Image
                  src="/images/jaimini_logo.png?v=2"
                  alt="Jaimini Homeocare Logo"
                  fill
                  sizes="32px"
                  unoptimized
                  className="object-contain"
                />
              </div>
              <div className="flex flex-col text-left">
                <span className="font-heading text-sm font-bold text-forest-deep">
                  Jaimini Homeocare
                </span>
                <span className="text-[8px] font-accent uppercase tracking-[0.2em] text-gold-text">
                  &amp; Healing Centre
                </span>
              </div>
            </Link>

            <button
              ref={closeButtonRef}
              type="button"
              onClick={onClose}
              aria-label="Close navigation menu"
              className="w-11 h-11 rounded-full flex items-center justify-center text-deep-charcoal hover:text-forest-deep hover:bg-champagne/40 transition-colors cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-forest-green"
            >
              <X size={20} strokeWidth={1.75} />
            </button>
          </div>

          {/* Primary Navigation Links */}
          <nav aria-label="Mobile Primary" className="px-6 py-6 divide-y divide-forest-green/10">
            {PRIMARY_NAV_ITEMS.map((item, idx) => {
              const active =
                item.href === "/"
                  ? pathname === "/"
                  : pathname === item.href || pathname.startsWith(`${item.href}/`);

              if (item.hasPanel) {
                return (
                  <motion.div
                    key={item.name}
                    initial={prefersReducedMotion ? { opacity: 1 } : { opacity: 0, x: 10 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{
                      duration: prefersReducedMotion ? 0 : 0.25,
                      delay: prefersReducedMotion ? 0 : idx * 0.04,
                      ease: [0.22, 1, 0.36, 1],
                    }}
                    className="py-1.5"
                  >
                    <button
                      type="button"
                      aria-expanded={servicesExpanded}
                      onClick={() => setServicesExpanded((prev) => !prev)}
                      className={`w-full min-h-[48px] flex items-center justify-between text-left font-heading text-xl font-semibold transition-colors cursor-pointer ${
                        active ? "text-forest-green" : "text-forest-deep"
                      }`}
                    >
                      <span>{item.name}</span>
                      <ChevronDown
                        size={17}
                        strokeWidth={1.75}
                        className={`transition-transform duration-200 ${
                          servicesExpanded ? "rotate-180 text-forest-green" : "text-deep-charcoal/50"
                        }`}
                      />
                    </button>

                    <AnimatePresence initial={false}>
                      {servicesExpanded && (
                        <motion.div
                          initial={{ height: 0, opacity: 0 }}
                          animate={{ height: "auto", opacity: 1 }}
                          exit={{ height: 0, opacity: 0 }}
                          transition={{ duration: 0.22, ease: [0.22, 1, 0.36, 1] }}
                          className="overflow-hidden pl-4 border-l border-warm-gold/60 mb-2 space-y-1"
                        >
                          {MOBILE_SERVICES.map((sub) => (
                            <Link
                              key={sub.name}
                              href={sub.href}
                              onClick={onClose}
                              className={`block py-2 text-xs font-medium transition-colors ${
                                pathname === sub.href
                                  ? "text-forest-green font-semibold"
                                  : "text-deep-charcoal/80 hover:text-forest-deep"
                              }`}
                            >
                              {sub.name}
                            </Link>
                          ))}
                        </motion.div>
                      )}
                    </AnimatePresence>
                  </motion.div>
                );
              }

              return (
                <motion.div
                  key={item.name}
                  initial={prefersReducedMotion ? { opacity: 1 } : { opacity: 0, x: 10 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{
                    duration: prefersReducedMotion ? 0 : 0.25,
                    delay: prefersReducedMotion ? 0 : idx * 0.04,
                    ease: [0.22, 1, 0.36, 1],
                  }}
                >
                  <Link
                    href={item.href}
                    onClick={onClose}
                    className={`min-h-[48px] py-1.5 flex items-center justify-between font-heading text-xl font-semibold transition-colors ${
                      active ? "text-forest-green" : "text-forest-deep hover:text-forest-green"
                    }`}
                  >
                    <span>{item.name}</span>
                    {active && <span className="w-1.5 h-1.5 rounded-full bg-warm-gold" />}
                  </Link>
                </motion.div>
              );
            })}
          </nav>
        </div>

        {/* Bottom CTA, WhatsApp, Call & Clinic Address */}
        <div className="p-6 border-t border-forest-green/10 bg-champagne/35 space-y-3.5 pb-[max(1.5rem,env(safe-area-inset-bottom))]">
          <a
            href={WHATSAPP_CONSULT_URL}
            target="_blank"
            rel="noopener noreferrer"
            onClick={onClose}
            className="flex items-center justify-center space-x-2 w-full h-12 bg-forest-green hover:bg-forest-deep text-ivory text-xs font-semibold tracking-wide rounded-full transition-colors"
          >
            <span>Book a Consultation</span>
            <ArrowRight size={14} className="text-champagne" />
          </a>

          <div className="grid grid-cols-2 gap-2.5">
            <a
              href={WHATSAPP_CONSULT_URL}
              target="_blank"
              rel="noopener noreferrer"
              onClick={onClose}
              className="flex items-center justify-center space-x-1.5 h-11 rounded-full bg-ivory border border-forest-green/20 text-forest-deep text-xs font-medium hover:border-forest-green transition-colors"
            >
              <FaWhatsapp size={14} className="text-forest-green" />
              <span>WhatsApp</span>
            </a>
            <a
              href="tel:+919316356317"
              onClick={onClose}
              className="flex items-center justify-center space-x-1.5 h-11 rounded-full bg-ivory border border-forest-green/20 text-forest-deep text-xs font-medium hover:border-forest-green transition-colors"
            >
              <Phone size={13} className="text-forest-green" />
              <span>Call Clinic</span>
            </a>
          </div>

          <div className="pt-2 flex items-start space-x-2 text-[11px] text-deep-charcoal/70 leading-relaxed">
            <MapPin size={13} className="text-gold-text mt-0.5 shrink-0" />
            <span>
              C-108 Saujanya Apartment, Nr. Anupam Cinema, Khokhra road, Ahmedabad - 380021
            </span>
          </div>
        </div>
      </motion.aside>
    </div>
  );
}
