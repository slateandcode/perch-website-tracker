"use client";

import { HERO_WORDS } from "@/lib/content";
import { useCyclingWord } from "@/lib/use-typewriter";

/**
 * The word inside the brackets in the headline. Kept to its own island so the
 * rest of the hero stays server-rendered.
 */
export function HeroWord() {
  const word = useCyclingWord(HERO_WORDS);
  return (
    <span className="font-mono font-medium tracking-[-0.01em]">
      {word}
    </span>
  );
}
