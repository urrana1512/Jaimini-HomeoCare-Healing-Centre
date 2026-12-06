"use client";

import React from "react";
import Link from "next/link";
import Image from "next/image";
import { motion, useReducedMotion } from "framer-motion";
import { ArrowRight, Phone } from "lucide-react";
import { FaWhatsapp } from "react-icons/fa";

interface ServiceItem {
  title: string;
  desc: string;
  href: string;
  image: string;
}

const MEGA_SERVICES: ServiceItem[] = [
  {
    title: "Homeopathy Consultation",
    desc: "Constitutional remedies targeting chronic and acute ailments at their root.",
    href: "/services/homeopathy",
    image: "/images/services/homeography_remedy.png",
  },
  {
    title: "Reiki Healing",
    desc: "Subtle biofield clearing to release stress and balance body chakras.",
    href: "/services/reiki-healing",
    image: "/images/services/reiki_healing.png",
  },
  {
    title: "Lama Fera Healing",
    desc: "Traditional Tibetan lineage sessions for aura defense and inner calm.",
    href: "/services/lama-fera",
    image: "/images/services/lama_fera.png",
  },
  {
    title: "Tarot Card Reading",
    desc: "Psychological archetype guidance mapping life transitions and clarity.",
    href: "/services/tarot-reading",
    image: "/images/services/tarot_reading.png",
  },
  {
    title: "Crystal Products",
    desc: "Natural gemstone bracelets and minerals attuned with Reiki parameters.",
    href: "/services/crystal-products",
    image: "/images/services/crystal_bracelets.png",
  },
];

const WHATSAPP_URL =
  "https://wa.me/919316356317?text=Hi%20Dr.%20Niyati,%20I%20would%20like%20guidance%20on%20which%20service%20fits%20my%20needs.";

interface ServicesPanelProps {
  onClose: () => void;
  onMouseEnter: () => void;
  onMouseLeave: () => void;
}

export default function ServicesPanel({
  onClose,
  onMouseEnter,
  onMouseLeave,
}: ServicesPanelProps) {
  const prefersReducedMotion = useReducedMotion();

  return (
    <motion.div
      id="services-mega-panel"
      onMouseEnter={onMouseEnter}
      onMouseLeave={onMouseLeave}
      initial={
        prefersReducedMotion
          ? { opacity: 0 }
          : { opacity: 0, y: 8, clipPath: "inset(0 0 12% 0)" }
      }
      animate={
        prefersReducedMotion
          ? { opacity: 1 }
          : { opacity: 1, y: 0, clipPath: "inset(0 0 0% 0)" }
      }
      exit={
        prefersReducedMotion
          ? { opacity: 0 }
          : { opacity: 0, y: 8, clipPath: "inset(0 0 12% 0)" }
      }
      transition={{ duration: prefersReducedMotion ? 0.14 : 0.28, ease: [0.22, 1, 0.36, 1] }}
      className="hidden lg:block fixed left-0 right-0 top-[var(--nav-h,86px)] z-40 px-6 lg:px-8 pt-2 pointer-events-auto"
    >
      <div className="max-w-5xl mx-auto rounded-3xl bg-ivory/90 backdrop-blur-2xl border border-forest-green/12 shadow-[0_24px_56px_rgba(7,61,45,0.12),inset_0_1px_0_rgba(255,255,255,0.8)] p-6 grid grid-cols-12 gap-6">
        {/* Left: Five Service Rows */}
        <div className="col-span-8 space-y-1.5">
          <div className="flex items-center justify-between px-3 pb-2 border-b border-forest-green/10">
            <span className="text-[10px] font-semibold uppercase tracking-[0.2em] text-gold-text">
              Holistic Modalities
            </span>
            <Link
              href="/services"
              onClick={onClose}
              className="text-[11px] font-medium text-forest-green hover:text-forest-deep inline-flex items-center space-x-1 transition-colors"
            >
              <span>View all services</span>
              <ArrowRight size={12} />
            </Link>
          </div>

          <div className="space-y-1">
            {MEGA_SERVICES.map((service, idx) => (
              <motion.div
                key={service.title}
                initial={prefersReducedMotion ? { opacity: 1 } : { opacity: 0, y: 6 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{
                  duration: prefersReducedMotion ? 0 : 0.22,
                  delay: prefersReducedMotion ? 0 : idx * 0.04,
                  ease: [0.22, 1, 0.36, 1],
                }}
              >
                <Link
                  href={service.href}
                  onClick={onClose}
                  className="group flex items-center space-x-4 p-2.5 rounded-xl hover:bg-champagne/40 transition-colors duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-forest-green"
                >
                  <div className="relative w-16 aspect-[4/3] rounded-lg overflow-hidden shrink-0 bg-off-white border border-forest-green/10">
                    <Image
                      src={service.image}
                      alt={service.title}
                      fill
                      sizes="64px"
                      className="object-cover grayscale group-hover:grayscale-0 transition-all duration-300 group-hover:scale-105"
                    />
                  </div>
                  <div className="min-w-0 flex-1">
                    <div className="flex items-center justify-between">
                      <span className="font-heading text-sm font-semibold text-forest-deep group-hover:text-forest-green transition-colors">
                        {service.title}
                      </span>
                      <ArrowRight
                        size={13}
                        className="text-forest-green opacity-0 -translate-x-1 group-hover:opacity-100 group-hover:translate-x-0 transition-all duration-200"
                      />
                    </div>
                    <p className="text-[11px] text-deep-charcoal/70 line-clamp-1 mt-0.5">
                      {service.desc}
                    </p>
                  </div>
                </Link>
              </motion.div>
            ))}
          </div>
        </div>

        {/* Right: Soft Champagne Guidance Card */}
        <div className="col-span-4 rounded-xl bg-champagne/55 border border-warm-gold/25 p-5 flex flex-col justify-between">
          <div className="space-y-2.5">
            <span className="text-[10px] font-semibold uppercase tracking-[0.2em] text-gold-text block">
              Personal Guidance
            </span>
            <h3 className="font-heading text-lg font-bold text-forest-deep leading-snug">
              Not sure where to begin?
            </h3>
            <p className="text-xs text-deep-charcoal/75 leading-relaxed">
              Speak directly with Dr. Niyati Rana&apos;s clinic to find the approach best suited to your wellbeing goals.
            </p>
          </div>

          <div className="space-y-2.5 pt-4 border-t border-warm-gold/25">
            <a
              href={WHATSAPP_URL}
              target="_blank"
              rel="noopener noreferrer"
              onClick={onClose}
              className="w-full py-2.5 px-4 rounded-full bg-forest-green hover:bg-forest-deep text-ivory text-xs font-medium inline-flex items-center justify-center space-x-2 transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-forest-green"
            >
              <FaWhatsapp size={14} className="text-champagne" />
              <span>Chat on WhatsApp</span>
            </a>

            <a
              href="tel:+919316356317"
              onClick={onClose}
              className="w-full py-2.5 px-4 rounded-full bg-ivory hover:bg-white text-forest-deep border border-forest-green/20 text-xs font-medium inline-flex items-center justify-center space-x-2 transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-forest-green"
            >
              <Phone size={13} className="text-forest-green" />
              <span>Call +91 93163 56317</span>
            </a>
          </div>
        </div>
      </div>
    </motion.div>
  );
}
