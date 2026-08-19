"use client";

import { useEffect, useRef, useState } from "react";
import { COUNT_UP_MS, prefersReducedMotion } from "./motion";

/**
 * A formatted stat that rolls up from zero the first time it's seen, and rolls
 * again whenever the value changes — which is what makes the range switch feel
 * like the dashboard recounting rather than swapping a label.
 *
 * Works on the string, not a number, so every digit run animates and the
 * formatting around it survives: "4,182" keeps its comma, "2m 14s" counts both
 * figures. Numerals are tabular everywhere, so nothing shifts while it runs.
 *
 * Server render and first paint show the real value — the roll starts only
 * once the tile is on screen, so without JS (or with reduced motion) the
 * number is simply there.
 */

const DIGIT_RUN = /\d[\d,]*/g;

function atProgress(value: string, progress: number): string {
  return value.replace(DIGIT_RUN, (run) => {
    const target = Number(run.replace(/,/g, ""));
    const current = Math.round(target * progress);
    return run.includes(",") ? current.toLocaleString("en-US") : String(current);
  });
}

export function useCountUp<T extends HTMLElement>(value: string) {
  const ref = useRef<T | null>(null);
  const [display, setDisplay] = useState(value);
  /** The tile has been seen once — later value changes animate immediately. */
  const seen = useRef(false);

  useEffect(() => {
    const el = ref.current;
    if (!el || prefersReducedMotion()) {
      setDisplay(value);
      return;
    }

    let raf = 0;
    const run = () => {
      const start = performance.now();
      const tick = (now: number) => {
        const t = Math.min((now - start) / COUNT_UP_MS, 1);
        const eased = 1 - (1 - t) ** 3;
        setDisplay(atProgress(value, eased));
        if (t < 1) raf = requestAnimationFrame(tick);
      };
      raf = requestAnimationFrame(tick);
    };

    if (seen.current) {
      run();
      return () => cancelAnimationFrame(raf);
    }

    const observer = new IntersectionObserver(
      (entries) => {
        if (entries.some((entry) => entry.isIntersecting)) {
          seen.current = true;
          observer.disconnect();
          run();
        }
      },
      { threshold: 0.4 },
    );
    observer.observe(el);

    return () => {
      observer.disconnect();
      cancelAnimationFrame(raf);
    };
  }, [value]);

  return { ref, display };
}
