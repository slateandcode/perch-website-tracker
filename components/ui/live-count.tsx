"use client";

import { cn } from "@/lib/cn";
import { useVisitorCount } from "@/lib/use-live-visitors";

/**
 * The visitors-on-site number. Tabular by nature, so the digits never shuffle
 * the layout as the count changes.
 *
 * The only client-side island in the nav and the dashboard — everything else on
 * the page is server-rendered.
 */
export function LiveCount({ className }: { className?: string }) {
  const visitors = useVisitorCount();
  return (
    <span className={cn("font-mono tabular-nums", className)}>{visitors}</span>
  );
}
