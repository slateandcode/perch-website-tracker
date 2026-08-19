import type { ReactNode } from "react";
import { cn } from "@/lib/cn";

/** 1200px measure with 40px margins — the frame every section aligns to. */
export function Container({
  className,
  children,
}: {
  className?: string;
  children: ReactNode;
}) {
  return (
    <div className={cn("mx-auto w-full max-w-[1200px] px-6 lg:px-10", className)}>
      {children}
    </div>
  );
}
