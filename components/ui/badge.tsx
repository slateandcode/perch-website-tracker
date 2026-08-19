import type { ReactNode } from "react";
import { cn } from "@/lib/cn";
import type { Delta } from "@/lib/content";

/**
 * Status badges — small-caps mono, instrument readout labels.
 * Delta colour follows direction: green up, red down, nothing else.
 */

type Tone = "signal" | "warning" | "neutral";

const TONES: Record<Tone, string> = {
  signal: "bg-signal-tint text-signal",
  warning: "bg-warning-tint text-warning",
  neutral: "bg-wash text-secondary",
};

export function Badge({
  tone = "neutral",
  compact = false,
  className,
  children,
}: {
  tone?: Tone;
  /** The tighter 3x6 padding used inside dashboard stat tiles. */
  compact?: boolean;
  className?: string;
  children: ReactNode;
}) {
  return (
    <span
      className={cn(
        "inline-flex items-center gap-1 rounded-chip font-mono text-[10px] font-semibold",
        compact ? "px-1.5 py-[3px]" : "px-2 py-1 tracking-[0.08em]",
        TONES[tone],
        className,
      )}
    >
      {children}
    </span>
  );
}

/** A percentage change, with the arrow that names its direction. */
export function DeltaBadge({ delta, compact = true }: { delta: Delta; compact?: boolean }) {
  const up = delta.direction === "up";
  return (
    <Badge tone={up ? "signal" : "warning"} compact={compact}>
      <span aria-hidden="true">{up ? "▲" : "▼"}</span>
      <span className="sr-only">{up ? "Up" : "Down"} </span>
      {delta.value}
    </Badge>
  );
}
