/**
 * Motion tokens and the one question every animated hook has to ask first.
 *
 * The design system is explicit: prefers-reduced-motion stops every animation
 * and transition, but counts still update. So the live counter ignores this
 * check and the typewriters/reveals all honour it.
 */

export function prefersReducedMotion(): boolean {
  return (
    typeof window !== "undefined" &&
    window.matchMedia("(prefers-reduced-motion: reduce)").matches
  );
}

/** Live pulse — the one thing allowed to move unprompted. */
export const LIVE_TICK_MS = 2400;

/** Hero headline typewriter. */
export const HERO_TYPE_MS = 75;
export const HERO_DELETE_MS = 40;
/** How long a completed word sits before it starts deleting. */
export const HERO_HOLD_MS = 2200;
/** Beat between one word clearing and the next starting. */
export const HERO_PAUSE_MS = 500;

/**
 * Terminal typewriter. Fast enough that the whole transcript lands in about
 * five seconds — the prompt underneath it isn't usable until it finishes, so
 * this is a wait, not just an effect.
 */
export const TERM_CHAR_MS = 13;
/** A line break reads as a pause, not a keystroke. */
export const TERM_NEWLINE_MS = 70;
export const TERM_LEAD_MS = 350;

/**
 * Scroll triggers, as a fraction of viewport height from the top.
 * Expressed as negative bottom rootMargin for IntersectionObserver: an element
 * intersects once its top passes (1 - margin) * viewport height.
 */
export const REVEAL_ROOT_MARGIN = "0px 0px -18% 0px"; // fires at 82% down
export const TERM_ROOT_MARGIN = "0px 0px -15% 0px"; // fires at 85% down

/**
 * Gap between reveal items that cross the trigger line together. Long enough
 * to read as a cascade, short enough that three pricing cards are all up in
 * around half a second.
 */
export const REVEAL_STAGGER_MS = 130;

/** Stat tiles rolling up from zero the first time they're seen. */
export const COUNT_UP_MS = 900;

/**
 * The maze ball's journey from the hero down into the terminal — time-based,
 * eased in and out over the whole run.
 *
 * It sets off START_DELAY after mount, once the hero's own entrance has
 * landed. Duration is path length over SPEED, clamped to MIN/MAX so a long
 * mobile page doesn't turn the trip into a crawl. SAMPLE_STEP is the
 * arc-length resolution the route and track are sampled at.
 */
export const JOURNEY_SPEED = 340; // px of path per second, before easing
export const JOURNEY_START_DELAY_MS = 1100;
export const JOURNEY_MIN_MS = 6000;
export const JOURNEY_MAX_MS = 14000;
export const JOURNEY_SAMPLE_STEP = 6;

/**
 * Backstop so a missed observer can never leave content hidden or the terminal
 * blank — the same 4s safety the design prototype shipped with.
 */
export const SAFETY_MS = 4000;
