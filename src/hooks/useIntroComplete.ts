"use client";

import { useState, useEffect, useCallback } from "react";

const INTRO_STORAGE_KEY = "jaimini_intro_played";

export function useIntroComplete() {
  const [showIntro, setShowIntro] = useState(true);
  const [heroReady, setHeroReady] = useState(false);

  useEffect(() => {
    const rafId = requestAnimationFrame(() => {
      const hasPlayed = sessionStorage.getItem(INTRO_STORAGE_KEY);
      if (hasPlayed) {
        setShowIntro(false);
        setHeroReady(true);
      }
    });

    const handleReplay = () => {
      setHeroReady(false);
      setShowIntro(true);
    };

    window.addEventListener("replay-jaimini-intro", handleReplay);
    return () => {
      cancelAnimationFrame(rafId);
      window.removeEventListener("replay-jaimini-intro", handleReplay);
    };
  }, []);

  const handleIntroComplete = useCallback(() => {
    sessionStorage.setItem(INTRO_STORAGE_KEY, "true");
    // Coordinate hero start slightly before overlay finishes fading out
    setHeroReady(true);
    setShowIntro(false);
  }, []);

  return { showIntro, heroReady, handleIntroComplete };
}
