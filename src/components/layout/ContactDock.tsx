"use client";

import React, { useState, useEffect, useRef } from "react";
import { motion, AnimatePresence, useReducedMotion } from "framer-motion";
import { Phone, MessageCircle, X } from "lucide-react";
import { FaWhatsapp, FaInstagram, FaGoogle } from "react-icons/fa";

const WHATSAPP_CONSULT_URL =
  "https://wa.me/919316356317?text=Hi%20Dr.%20Niyati,%20I%20would%20like%20to%20book%20a%20consultation.";

interface RadialContactItem {
  id: string;
  label: string;
  href: string;
  external?: boolean;
  angleDeg: number;
  icon: React.ReactNode;
  styleClass: string;
}

const CONTACT_ITEMS: RadialContactItem[] = [
  {
    id: "call",
    label: "Call Clinic",
    href: "tel:+919316356317",
    external: false,
    angleDeg: -90,
    icon: <Phone size={18} strokeWidth={1.9} />,
    styleClass:
      "bg-ivory text-forest-deep border-forest-green/25 hover:bg-forest-green hover:text-ivory hover:border-forest-green",
  },
  {
    id: "whatsapp",
    label: "WhatsApp",
    href: WHATSAPP_CONSULT_URL,
    external: true,
    angleDeg: -120,
    icon: <FaWhatsapp size={20} />,
    styleClass:
      "bg-ivory text-[#169C46] border-forest-green/20 hover:bg-[#25D366] hover:text-white hover:border-[#25D366]",
  },
  {
    id: "instagram",
    label: "Instagram",
    href: "https://www.instagram.com/jaimini_healing_centre?igsh=MWhqMjVhZDhmNGRzcQ==",
    external: true,
    angleDeg: -150,
    icon: <FaInstagram size={18} />,
    styleClass:
      "bg-ivory text-[#C13584] border-warm-gold/30 hover:bg-[#C13584] hover:text-white hover:border-[#C13584]",
  },
  {
    id: "google",
    label: "Google Profile",
    href: "https://share.google/KuAHjNg9r2FbYYUJN",
    external: true,
    angleDeg: -180,
    icon: <FaGoogle size={16} />,
    styleClass:
      "bg-ivory text-forest-deep border-warm-gold/35 hover:bg-forest-deep hover:text-ivory hover:border-forest-deep",
  },
];

const RADIUS_PX = 108;

export default function ContactDock() {
  const prefersReducedMotion = useReducedMotion();
  const [open, setOpen] = useState(false);
  const [pinnedByClick, setPinnedByClick] = useState(false);
  const containerRef = useRef<HTMLDivElement>(null);
  const closeTimeoutRef = useRef<ReturnType<typeof setTimeout> | null>(null);

  const clearHoverTimer = () => {
    if (closeTimeoutRef.current) {
      clearTimeout(closeTimeoutRef.current);
      closeTimeoutRef.current = null;
    }
  };

  useEffect(() => {
    if (!open) return;

    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        setOpen(false);
        setPinnedByClick(false);
      }
    };

    const handlePointerDown = (e: PointerEvent) => {
      if (
        containerRef.current &&
        !containerRef.current.contains(e.target as Node)
      ) {
        setOpen(false);
        setPinnedByClick(false);
      }
    };

    document.addEventListener("keydown", handleKeyDown);
    document.addEventListener("pointerdown", handlePointerDown);

    return () => {
      document.removeEventListener("keydown", handleKeyDown);
      document.removeEventListener("pointerdown", handlePointerDown);
    };
  }, [open]);

  useEffect(() => clearHoverTimer, []);

  const handleMouseEnter = () => {
    clearHoverTimer();
    setOpen(true);
  };

  const handleMouseLeave = () => {
    if (pinnedByClick) return;
    clearHoverTimer();
    closeTimeoutRef.current = setTimeout(() => {
      setOpen(false);
    }, 180);
  };

  const handleToggleClick = () => {
    clearHoverTimer();
    if (open && pinnedByClick) {
      setOpen(false);
      setPinnedByClick(false);
    } else {
      setOpen(true);
      setPinnedByClick(true);
    }
  };

  return (
    <div
      ref={containerRef}
      onMouseEnter={handleMouseEnter}
      onMouseLeave={handleMouseLeave}
      className="fixed bottom-5 right-5 sm:bottom-7 sm:right-7 z-50 flex items-center justify-center"
    >
      {/* Subtle circular halo hitbox when open so hovering across gaps stays open smoothly */}
      {open && (
        <div
          aria-hidden="true"
          className="fixed bottom-0 right-0 w-[230px] h-[230px] pointer-events-auto"
          style={{ clipPath: "circle(165px at calc(100% - 48px) calc(100% - 48px))" }}
        />
      )}

      {/* Radial Arc Items around the main floating button */}
      <AnimatePresence>
        {open &&
          CONTACT_ITEMS.map((item, idx) => {
            const rad = (item.angleDeg * Math.PI) / 180;
            const x = Math.round(Math.cos(rad) * RADIUS_PX);
            const y = Math.round(Math.sin(rad) * RADIUS_PX);

            return (
              <motion.a
                key={item.id}
                href={item.href}
                target={item.external ? "_blank" : undefined}
                rel={item.external ? "noopener noreferrer" : undefined}
                aria-label={item.label}
                onClick={() => {
                  setOpen(false);
                  setPinnedByClick(false);
                }}
                initial={
                  prefersReducedMotion
                    ? { opacity: 0, x, y }
                    : { opacity: 0, scale: 0.4, x: 0, y: 0 }
                }
                animate={
                  prefersReducedMotion
                    ? { opacity: 1, x, y }
                    : { opacity: 1, scale: 1, x, y }
                }
                exit={
                  prefersReducedMotion
                    ? { opacity: 0, x, y }
                    : { opacity: 0, scale: 0.4, x: 0, y: 0 }
                }
                transition={{
                  type: "spring",
                  stiffness: 420,
                  damping: 26,
                  delay: prefersReducedMotion ? 0 : idx * 0.035,
                }}
                className={`group absolute w-12 h-12 rounded-full border backdrop-blur-xl shadow-[0_10px_28px_rgba(7,61,45,0.16)] flex items-center justify-center transition-colors duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-forest-green focus-visible:ring-offset-2 focus-visible:ring-offset-ivory ${item.styleClass}`}
              >
                {item.icon}
                <span className="pointer-events-none absolute -top-8 left-1/2 -translate-x-1/2 px-2.5 py-1 rounded-full bg-forest-deep text-ivory text-[10px] font-semibold tracking-wide whitespace-nowrap opacity-0 group-hover:opacity-100 group-focus-visible:opacity-100 transition-opacity duration-200 shadow-md">
                  {item.label}
                </span>
              </motion.a>
            );
          })}
      </AnimatePresence>

      {/* Main Circular Floating Contact Trigger Button */}
      <button
        type="button"
        onClick={handleToggleClick}
        aria-label={open ? "Close contact menu" : "Open quick contact menu"}
        aria-expanded={open}
        className={`relative w-14 h-14 rounded-full flex items-center justify-center border shadow-[0_14px_34px_rgba(7,61,45,0.28)] transition-all duration-300 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-warm-gold focus-visible:ring-offset-2 focus-visible:ring-offset-ivory ${
          open
            ? "bg-forest-deep text-warm-gold border-warm-gold/50 scale-105"
            : "bg-forest-green hover:bg-forest-deep text-ivory border-warm-gold/40 hover:scale-105"
        }`}
      >
        <AnimatePresence mode="wait" initial={false}>
          {open ? (
            <motion.span
              key="close"
              initial={{ opacity: 0, rotate: -45 }}
              animate={{ opacity: 1, rotate: 0 }}
              exit={{ opacity: 0, rotate: 45 }}
              transition={{ duration: 0.18 }}
              className="flex items-center justify-center"
            >
              <X size={22} strokeWidth={2} />
            </motion.span>
          ) : (
            <motion.span
              key="open"
              initial={{ opacity: 0, scale: 0.8 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.8 }}
              transition={{ duration: 0.18 }}
              className="flex items-center justify-center"
            >
              <MessageCircle size={22} strokeWidth={1.9} />
            </motion.span>
          )}
        </AnimatePresence>
      </button>
    </div>
  );
}
