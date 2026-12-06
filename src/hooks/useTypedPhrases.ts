"use client";

import { useState, useEffect, RefObject } from "react";
import { useReducedMotion } from "framer-motion";

interface UseTypedPhrasesOptions {
  phrases: string[];
  containerRef?: RefObject<HTMLElement | null>;
  active?: boolean;
  startDelayMs?: number;
  holdDurationMs?: number;
}

interface UseTypedPhrasesResult {
  displayText: string;
  phraseIndex: number;
  isTyping: boolean;
  isPhraseComplete: boolean;
  isReducedMotion: boolean;
}

export function useTypedPhrases({
  phrases,
  containerRef,
  active = true,
  startDelayMs = 1100,
  holdDurationMs = 2400,
}: UseTypedPhrasesOptions): UseTypedPhrasesResult {
  const prefersReducedMotion = Boolean(useReducedMotion());
  const firstPhrase = phrases[0] || "";

  const [phraseIndex, setPhraseIndex] = useState(0);
  const [displayText, setDisplayText] = useState(firstPhrase);
  const [phase, setPhase] = useState<"idle" | "typing" | "holding" | "deleting">("idle");
  const [isVisible, setIsVisible] = useState(true);
  const [isTabActive, setIsTabActive] = useState(true);

  // Track visibility (tab + IntersectionObserver)
  useEffect(() => {
    const handleVis = () => setIsTabActive(!document.hidden);
    document.addEventListener("visibilitychange", handleVis);

    const el = containerRef?.current;
    let observer: IntersectionObserver | null = null;
    if (el && typeof IntersectionObserver !== "undefined") {
      observer = new IntersectionObserver(
        ([entry]) => {
          setIsVisible(entry.isIntersecting);
        },
        { threshold: 0.1 }
      );
      observer.observe(el);
    }

    return () => {
      document.removeEventListener("visibilitychange", handleVis);
      if (observer) observer.disconnect();
    };
  }, [containerRef]);

  // Trigger initial cycle after headline settles (first phrase is SSR default; holds then rotates cleanly)
  useEffect(() => {
    if (!active || prefersReducedMotion || phrases.length <= 1) return;

    const timer = setTimeout(() => {
      setPhase("holding");
    }, startDelayMs);

    return () => clearTimeout(timer);
  }, [active, prefersReducedMotion, phrases.length, startDelayMs]);

  useEffect(() => {
    if (
      prefersReducedMotion ||
      !active ||
      !isVisible ||
      !isTabActive ||
      phase === "idle" ||
      phrases.length === 0
    ) {
      return;
    }

    const currentFull = phrases[phraseIndex % phrases.length];
    let timer: ReturnType<typeof setTimeout>;

    if (phase === "holding") {
      timer = setTimeout(() => {
        setPhase("deleting");
      }, holdDurationMs);
    } else if (phase === "deleting") {
      if (displayText.length > 0) {
        timer = setTimeout(() => {
          setDisplayText(currentFull.slice(0, displayText.length - 1));
        }, 35);
      } else {
        timer = setTimeout(() => {
          setPhraseIndex((prev) => (prev + 1) % phrases.length);
          setPhase("typing");
        }, 220);
      }
    } else if (phase === "typing") {
      if (displayText.length < currentFull.length) {
        const jitter = ((displayText.length * 17) % 24) - 10; // deterministic 52..76ms jitter
        const speed = 62 + jitter;
        timer = setTimeout(() => {
          setDisplayText(currentFull.slice(0, displayText.length + 1));
        }, speed);
      } else {
        timer = setTimeout(() => {
          setPhase("holding");
        }, 40);
      }
    }

    return () => clearTimeout(timer);
  }, [
    phase,
    displayText,
    phraseIndex,
    phrases,
    active,
    isVisible,
    isTabActive,
    prefersReducedMotion,
    holdDurationMs,
  ]);

  if (prefersReducedMotion) {
    return {
      displayText: firstPhrase,
      phraseIndex: 0,
      isTyping: false,
      isPhraseComplete: true,
      isReducedMotion: true,
    };
  }

  const currentFull = phrases[phraseIndex % phrases.length] || firstPhrase;
  const isPhraseComplete = displayText === currentFull;

  return {
    displayText,
    phraseIndex,
    isTyping: phase === "typing" || phase === "deleting",
    isPhraseComplete,
    isReducedMotion: false,
  };
}
