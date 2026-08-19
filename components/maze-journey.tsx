"use client";

import { useMazeJourney } from "@/lib/use-maze-journey";

/**
 * The ball that solves the hero maze and rides the margin down into the
 * terminal, plus the track it rides on. One absolutely-positioned overlay
 * spanning <main> — it renders nothing on the server and nothing until the
 * hook has measured the page, so it can never shift layout or mismatch
 * hydration. The hook drives everything by mutating transform and dashoffset
 * directly; React only renders the shells.
 *
 * The base track is the same hairline vocabulary as the page's rules; the
 * progress stroke and the ball are signal green with a paper ring — the same
 * "you, now" the live dot uses, which is exactly what the ball is.
 */
export function MazeJourney() {
  const { geometry, ballRef, trackProgressRef } = useMazeJourney();
  if (!geometry) return null;

  return (
    <div aria-hidden="true" className="pointer-events-none absolute inset-0 z-10">
      <svg
        width={geometry.w}
        height={geometry.h}
        viewBox={`0 0 ${geometry.w} ${geometry.h}`}
        className="absolute top-0 left-0"
      >
        <path
          d={geometry.trackD}
          fill="none"
          stroke="var(--color-hairline)"
          strokeWidth={1.5}
        />
        <path
          ref={trackProgressRef}
          d={geometry.trackD}
          fill="none"
          stroke="var(--color-signal)"
          strokeWidth={2}
          strokeLinecap="round"
          pathLength={1}
          strokeDasharray={1}
          style={{ strokeDashoffset: 1 }}
        />
      </svg>
      <div
        ref={ballRef}
        className="absolute top-0 left-0 size-3 rounded-full bg-signal ring-2 ring-paper will-change-transform"
        style={{ transform: "translate3d(-100px, -100px, 0)" }}
      />
    </div>
  );
}
