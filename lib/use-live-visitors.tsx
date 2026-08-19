"use client";

import { createContext, useContext, useEffect, useState } from "react";
import { LIVE_TICK_MS } from "./motion";

/**
 * The visitors-on-site count.
 *
 * "The count changes as visitors arrive and leave — no easing, no odometer
 * roll. An instrument updates; it doesn't perform." So the number is replaced
 * outright every tick, and it keeps updating under prefers-reduced-motion.
 *
 * Steps are weighted to drift gently upward with the occasional dip.
 */
const STEPS = [1, 2, 0, 1, -1, 3, 1, -2, 1, 4] as const;

/** Deterministic so the server and the first client render agree. */
const START = 127;
const FLOOR = 84;

function useVisitorTicker(): number {
  const [visitors, setVisitors] = useState(START);

  useEffect(() => {
    const id = setInterval(() => {
      const step = STEPS[Math.floor(Math.random() * STEPS.length)] ?? 0;
      setVisitors((current) => Math.max(FLOOR, current + step));
    }, LIVE_TICK_MS);
    return () => clearInterval(id);
  }, []);

  return visitors;
}

/**
 * Shared so the nav pill and the dashboard's live readout can never disagree —
 * two different numbers claiming to be "right now" would undo the whole point.
 */
const LiveVisitorsContext = createContext<number>(START);

export function LiveVisitorsProvider({ children }: { children: React.ReactNode }) {
  const visitors = useVisitorTicker();
  return <LiveVisitorsContext value={visitors}>{children}</LiveVisitorsContext>;
}

export function useVisitorCount(): number {
  return useContext(LiveVisitorsContext);
}
