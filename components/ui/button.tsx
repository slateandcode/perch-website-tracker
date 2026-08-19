import type { ButtonHTMLAttributes } from "react";
import { cn } from "@/lib/cn";

/**
 * Buttons.
 *
 * Primary is the one green thing on most screens. Verbs, not nouns.
 * Hover moves background and border only — nothing changes position — and the
 * focus ring appears instantly, with no transition, because keyboards don't wait.
 */

type Variant = "primary" | "secondary" | "dark" | "ghost";
type Size = "sm" | "md" | "lg";

const VARIANTS: Record<Variant, string> = {
  primary:
    "text-surface bg-signal border-signal hover:bg-signal-hover hover:border-signal-hover active:bg-signal-active active:border-signal-active focus-visible:ring-signal/45",
  secondary:
    "text-ink bg-surface border-hairline hover:bg-paper focus-visible:ring-ink/30",
  dark: "text-surface bg-ink border-ink hover:bg-ink/85 hover:border-ink/85 focus-visible:ring-ink/40",
  ghost:
    "text-secondary bg-transparent border-transparent hover:text-ink hover:bg-wash focus-visible:ring-ink/30",
};

const SIZES: Record<Size, string> = {
  sm: "text-[13px] px-3 py-[7px]",
  md: "text-[13px] px-[14px] py-2",
  lg: "text-[14px] px-[18px] py-[11px]",
};

export type ButtonProps = ButtonHTMLAttributes<HTMLButtonElement> & {
  variant?: Variant;
  size?: Size;
  /**
   * Set when the button sits on a white card rather than the paper background,
   * so the focus ring's inner gap matches what's actually behind it.
   */
  onSurface?: boolean;
};

export function Button({
  variant = "primary",
  size = "md",
  onSurface = false,
  className,
  type = "button",
  ...props
}: ButtonProps) {
  return (
    <button
      type={type}
      className={cn(
        "cursor-pointer rounded-control border font-sans font-medium whitespace-nowrap transition-hover",
        "focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-offset-2",
        onSurface ? "focus-visible:ring-offset-surface" : "focus-visible:ring-offset-paper",
        VARIANTS[variant],
        SIZES[size],
        className,
      )}
      {...props}
    />
  );
}
