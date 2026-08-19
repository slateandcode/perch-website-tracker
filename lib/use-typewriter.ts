"use client";

import { useEffect, useRef, useState } from "react";
import {
  HERO_DELETE_MS,
  HERO_HOLD_MS,
  HERO_PAUSE_MS,
  HERO_TYPE_MS,
  prefersReducedMotion,
  SAFETY_MS,
  TERM_CHAR_MS,
  TERM_LEAD_MS,
  TERM_NEWLINE_MS,
  TERM_ROOT_MARGIN,
} from "./motion";

/**
 * The hero headline's cycling word.
 *
 * Starts on the first word, fully typed, and holds before the first delete — so
 * the server render, the no-JS render and the reduced-motion render are all the
 * same complete phrase rather than an empty bracket.
 */
export function useCyclingWord(words: readonly string[]): string {
  const [word, setWord] = useState(words[0] ?? "");

  useEffect(() => {
    if (prefersReducedMotion()) return;

    let wordIndex = 0;
    let chars = words[0]?.length ?? 0;
    let deleting = false;
    let timer: ReturnType<typeof setTimeout>;

    const tick = () => {
      const current = words[wordIndex] ?? "";
      let delay: number;

      if (deleting) {
        chars--;
        if (chars <= 0) {
          chars = 0;
          deleting = false;
          wordIndex = (wordIndex + 1) % words.length;
          delay = HERO_PAUSE_MS;
        } else {
          delay = HERO_DELETE_MS;
        }
      } else {
        chars++;
        if (chars >= current.length) {
          chars = current.length;
          deleting = true;
          delay = HERO_HOLD_MS;
        } else {
          delay = HERO_TYPE_MS;
        }
      }

      setWord((words[wordIndex] ?? "").slice(0, chars));
      timer = setTimeout(tick, delay);
    };

    timer = setTimeout(tick, HERO_HOLD_MS);
    return () => clearTimeout(timer);
  }, [words]);

  return word;
}

/**
 * Types the terminal transcript out once it scrolls into view.
 *
 * Renders complete on the server, then clears itself on mount only if it is
 * still below the fold — so the text is never blank for a reader without JS or
 * with reduced motion, and the clear happens off-screen where it can't flash.
 */
export function useTypedTranscript<T extends HTMLElement>(full: string) {
  const ref = useRef<T | null>(null);
  const [text, setText] = useState(full);

  useEffect(() => {
    const el = ref.current;
    if (!el || prefersReducedMotion()) return;

    // Already on screen — leave the finished text rather than rewind it.
    if (el.getBoundingClientRect().top < window.innerHeight) return;

    setText("");

    let timer: ReturnType<typeof setTimeout> | undefined;
    let started = false;

    const type = (index: number) => {
      setText(full.slice(0, index));
      if (index >= full.length) return;
      // The pause follows the character just typed, so line breaks breathe.
      const delay = full[index - 1] === "\n" ? TERM_NEWLINE_MS : TERM_CHAR_MS;
      timer = setTimeout(() => type(index + 1), delay);
    };

    const start = () => {
      if (started) return;
      started = true;
      timer = setTimeout(() => type(1), TERM_LEAD_MS);
    };

    const observer = new IntersectionObserver(
      (entries) => {
        if (entries.some((entry) => entry.isIntersecting)) {
          start();
          observer.disconnect();
        }
      },
      { rootMargin: TERM_ROOT_MARGIN },
    );
    observer.observe(el);

    const safety = setTimeout(start, SAFETY_MS);

    return () => {
      observer.disconnect();
      clearTimeout(safety);
      if (timer) clearTimeout(timer);
    };
  }, [full]);

  // `done` gates the live prompt: it is true on the server and for anyone who
  // won't see the typing, so the terminal is interactive from the first paint
  // in exactly the cases where nothing is going to type itself.
  return { ref, text, done: text === full };
}
