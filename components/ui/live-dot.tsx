import { cn } from "@/lib/cn";

/**
 * The live pulse — the one motion that runs unprompted.
 * A solid dot with a second copy scaling out behind it.
 */
export function LiveDot({
  size = 7,
  pulse = true,
  className,
}: {
  size?: number;
  pulse?: boolean;
  className?: string;
}) {
  return (
    <span
      className={cn("relative inline-block shrink-0", className)}
      style={{ width: size, height: size }}
      aria-hidden="true"
    >
      {pulse && (
        <span className="absolute inset-0 rounded-full bg-signal animate-perch-pulse" />
      )}
      <span className="absolute inset-0 rounded-full bg-signal" />
    </span>
  );
}
