"use client";

import React, { useRef, useState, useEffect } from "react";
import { motion, useMotionValue, useSpring, useReducedMotion } from "framer-motion";
import { ArrowRight } from "lucide-react";

interface MagneticCtaProps {
  href: string;
  label: string;
  compact?: boolean;
  external?: boolean;
  onClick?: () => void;
  className?: string;
}

export default function MagneticCta({
  href,
  label,
  compact = false,
  external = true,
  onClick,
  className = "",
}: MagneticCtaProps) {
  const ref = useRef<HTMLAnchorElement>(null);
  const prefersReducedMotion = useReducedMotion();
  const [isFinePointer, setIsFinePointer] = useState(false);

  const rawX = useMotionValue(0);
  const rawY = useMotionValue(0);
  const x = useSpring(rawX, { stiffness: 220, damping: 18, mass: 0.5 });
  const y = useSpring(rawY, { stiffness: 220, damping: 18, mass: 0.5 });

  useEffect(() => {
    const mq = window.matchMedia("(pointer: fine) and (hover: hover)");
    const update = () => setIsFinePointer(mq.matches);
    const rafId = requestAnimationFrame(update);
    mq.addEventListener("change", update);
    return () => {
      cancelAnimationFrame(rafId);
      mq.removeEventListener("change", update);
    };
  }, []);

  const enabled = isFinePointer && !prefersReducedMotion;

  const handlePointerMove = (e: React.PointerEvent<HTMLAnchorElement>) => {
    if (!enabled || !ref.current) return;
    const rect = ref.current.getBoundingClientRect();
    const dx = ((e.clientX - (rect.left + rect.width / 2)) / (rect.width / 2)) * 8;
    const dy = ((e.clientY - (rect.top + rect.height / 2)) / (rect.height / 2)) * 6;
    rawX.set(Math.max(-8, Math.min(8, dx)));
    rawY.set(Math.max(-6, Math.min(6, dy)));
  };

  const handlePointerLeave = () => {
    rawX.set(0);
    rawY.set(0);
  };

  return (
    <motion.a
      ref={ref}
      href={href}
      target={external ? "_blank" : undefined}
      rel={external ? "noopener noreferrer" : undefined}
      onClick={onClick}
      onPointerMove={handlePointerMove}
      onPointerLeave={handlePointerLeave}
      style={enabled ? { x, y } : undefined}
      className={`group relative overflow-hidden inline-flex items-center justify-center rounded-full bg-forest-green text-ivory font-semibold tracking-[0.01em] transition-colors duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-forest-green focus-visible:ring-offset-2 focus-visible:ring-offset-ivory ${
        compact ? "h-10 px-5 text-xs" : "h-12 sm:h-[52px] px-7 text-sm"
      } ${className}`}
    >
      {/* Left-to-right forest-deep sweep fill on hover */}
      <span
        aria-hidden="true"
        className="absolute inset-0 bg-forest-deep origin-left scale-x-0 group-hover:scale-x-100 transition-transform duration-300 ease-[cubic-bezier(0.22,1,0.36,1)]"
      />
      <span className="relative z-10 inline-flex items-center space-x-2">
        <span>{label}</span>
        <ArrowRight
          size={compact ? 14 : 16}
          className="text-champagne transition-transform duration-200 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:translate-x-[3px]"
        />
      </span>
    </motion.a>
  );
}
