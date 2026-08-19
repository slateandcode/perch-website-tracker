"use client";

import { DeltaBadge } from "@/components/ui/badge";
import { Eyebrow } from "@/components/ui/eyebrow";
import type { Stat } from "@/lib/content";
import { useCountUp } from "@/lib/use-count-up";

/** Label, metric, delta — in that order, every time. The metric counts up. */
export function StatTile({ stat }: { stat: Stat }) {
  const { ref, display } = useCountUp<HTMLParagraphElement>(stat.value);

  return (
    <div>
      <Eyebrow className="mb-3 block">{stat.label}</Eyebrow>
      <p
        ref={ref}
        className="mt-0 mb-2.5 font-mono text-[32px] leading-none font-medium tabular-nums"
      >
        {display}
      </p>
      <DeltaBadge delta={stat.delta} />
    </div>
  );
}
