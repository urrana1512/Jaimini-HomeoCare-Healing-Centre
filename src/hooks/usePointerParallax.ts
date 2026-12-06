"use client";

import { useEffect, useState, RefObject } from "react";
import { useMotionValue, useSpring, useReducedMotion, MotionValue } from "framer-motion";

interface PointerParallaxResult {
  x: MotionValue<number>;
  y: MotionValue<number>;
  enabled: boolean;
}

export function usePointerParallax(
  containerRef: RefObject<HTMLElement | null>
): PointerParallaxResult {
  const prefersReducedMotion = useReducedMotion();
  const [isFinePointer, setIsFinePointer] = useState(false);

  const rawX = useMotionValue(0);
  const rawY = useMotionValue(0);

  const springConfig = { stiffness: 90, damping: 20, mass: 0.8 };
  const x = useSpring(rawX, springConfig);
  const y = useSpring(rawY, springConfig);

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

  useEffect(() => {
    const el = containerRef.current;
    if (!el || !enabled) {
      rawX.set(0);
      rawY.set(0);
      return;
    }

    const handlePointerMove = (e: PointerEvent) => {
      const rect = el.getBoundingClientRect();
      if (!rect.width || !rect.height) return;
      const nx = ((e.clientX - rect.left) / rect.width - 0.5) * 2;
      const ny = ((e.clientY - rect.top) / rect.height - 0.5) * 2;
      rawX.set(Math.max(-1, Math.min(1, nx)));
      rawY.set(Math.max(-1, Math.min(1, ny)));
    };

    const handlePointerLeave = () => {
      rawX.set(0);
      rawY.set(0);
    };

    el.addEventListener("pointermove", handlePointerMove, { passive: true });
    el.addEventListener("pointerleave", handlePointerLeave);
    return () => {
      el.removeEventListener("pointermove", handlePointerMove);
      el.removeEventListener("pointerleave", handlePointerLeave);
    };
  }, [containerRef, enabled, rawX, rawY]);

  return { x, y, enabled };
}
