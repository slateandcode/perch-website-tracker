import type { ReactNode } from "react";
import { cn } from "@/lib/cn";

/**
 * Mono small-caps eyebrow — the readout label that titles every module.
 * 10px inside dashboard modules, 11px for page-level section and nav labels.
 */

type Tone = "secondary" | "signal" | "ink" | "inherit";

const TONES: Record<Tone, string> = {
  secondary: "text-secondary",
  signal: "text-signal",
  ink: "text-ink",
  /** Let an interactive parent own the colour, so its whole box is the hover target. */
  inherit: "",
};

export function Eyebrow({
  size = "sm",
  tone = "secondary",
  className,
  children,
}: {
  size?: "sm" | "md";
  tone?: Tone;
  className?: string;
  children: ReactNode;
}) {
  return (
    <span
      className={cn(
        "font-mono tracking-[0.08em]",
        size === "sm" ? "text-[10px]" : "text-[11px]",
        TONES[tone],
        className,
      )}
    >
      {children}
    </span>
  );
}
