"use client";

import type { ReactNode } from "react";
import { cn } from "@/lib/cn";
import { useReveal } from "@/lib/use-reveal";

/**
 * A section that rises into place the first time it's scrolled to.
 *
 * A client component only so it can hold the observer — the children it wraps
 * stay server-rendered.
 */
export function RevealSection({
  id,
  className,
  children,
}: {
  id?: string;
  className?: string;
  children: ReactNode;
}) {
  const ref = useReveal<HTMLElement>();

  return (
    // "idle" matches no rule, so the section renders visible until the hook
    // decides otherwise — and stays visible if the hook never runs.
    <section ref={ref} id={id} data-reveal="idle" className={cn("scroll-mt-[72px]", className)}>
      {children}
    </section>
  );
}
