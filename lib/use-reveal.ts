"use client";

import { useEffect, useRef } from "react";
import {
  prefersReducedMotion,
  REVEAL_ROOT_MARGIN,
  REVEAL_STAGGER_MS,
  SAFETY_MS,
} from "./motion";

/**
 * Scroll reveal, in two modes.
 *
 * A section with no marked children rises as one block — 20px rise + fade,
 * 700ms, once. A section that marks children with [data-reveal-item] hands the
 * reveal down to them instead: each item hides individually, reveals as it
 * crosses the trigger line, and items that cross together cascade at
 * REVEAL_STAGGER_MS apart. The item's own attribute value picks the shape —
 * "rise", "pop" or "fade"; see the [data-reveal] rules in app/globals.css.
 *
 * Deliberately additive either way: everything renders visible and this only
 * hides what starts below the fold. Content is therefore never hidden without
 * JS, never hidden above the fold, and a 4s backstop reveals anything that is
 * on screen but still hidden — the stuck case, and only that case. Content
 * still below the fold at 4s stays with the observer, so the reveal keeps
 * firing on scroll however long the page has been open. (The old backstop
 * revealed everything on the timer, which quietly cancelled every scroll
 * animation for anyone who read the hero first.)
 */

/** Past the point where the observer should already have fired. */
function shouldBeVisible(node: HTMLElement): boolean {
  return node.getBoundingClientRect().top <= window.innerHeight;
}
export function useReveal<T extends HTMLElement>() {
  const ref = useRef<T | null>(null);

  useEffect(() => {
    const el = ref.current;
    if (!el || prefersReducedMotion()) return;

    const items = Array.from(
      el.querySelectorAll<HTMLElement>("[data-reveal-item]"),
    ).filter((item) => !shouldBeVisible(item));

    // Section mode — no marked children start below the fold, so the section
    // itself is the unit (or, if even the section is visible, nothing hides).
    if (items.length === 0) {
      if (shouldBeVisible(el)) return;

      el.dataset.reveal = "hidden";

      const show = () => {
        el.dataset.reveal = "shown";
      };

      const observer = new IntersectionObserver(
        (entries) => {
          if (entries.some((entry) => entry.isIntersecting)) {
            show();
            observer.disconnect();
          }
        },
        { rootMargin: REVEAL_ROOT_MARGIN },
      );
      observer.observe(el);

      const safety = setTimeout(() => {
        if (shouldBeVisible(el)) {
          show();
          observer.disconnect();
        }
      }, SAFETY_MS);

      return () => {
        observer.disconnect();
        clearTimeout(safety);
      };
    }

    // Item mode — each marked child reveals on its own schedule.
    for (const item of items) {
      item.dataset.reveal = "hidden";
    }

    const show = (item: HTMLElement, delay: number) => {
      item.style.setProperty("--reveal-delay", `${delay}ms`);
      item.dataset.reveal = "shown";
    };

    const observer = new IntersectionObserver(
      (entries) => {
        // Items arriving in the same batch cascade in reading order —
        // observer order isn't guaranteed to be document order.
        const arriving = entries
          .filter((entry) => entry.isIntersecting)
          .map((entry) => entry.target as HTMLElement)
          .sort((a, b) => {
            const ra = a.getBoundingClientRect();
            const rb = b.getBoundingClientRect();
            return ra.top - rb.top || ra.left - rb.left;
          });

        arriving.forEach((item, index) => {
          show(item, index * REVEAL_STAGGER_MS);
          observer.unobserve(item);
        });
      },
      { rootMargin: REVEAL_ROOT_MARGIN },
    );
    for (const item of items) {
      observer.observe(item);
    }

    const safety = setTimeout(() => {
      for (const item of items) {
        if (item.dataset.reveal !== "shown" && shouldBeVisible(item)) {
          show(item, 0);
          observer.unobserve(item);
        }
      }
    }, SAFETY_MS);

    return () => {
      observer.disconnect();
      clearTimeout(safety);
    };
  }, []);

  return ref;
}
