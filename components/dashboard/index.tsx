"use client";

import { useEffect, useRef, useState } from "react";
import { DotMap } from "@/components/dashboard/dot-map";
import { Sources } from "@/components/dashboard/sources";
import { StatTile } from "@/components/dashboard/stat-tile";
import { TopPages } from "@/components/dashboard/top-pages";
import { VisitorsChart } from "@/components/dashboard/visitors-chart";
import { Button } from "@/components/ui/button";
import { Container } from "@/components/ui/container";
import { Eyebrow } from "@/components/ui/eyebrow";
import { LiveCount } from "@/components/ui/live-count";
import { LiveDot } from "@/components/ui/live-dot";
import { RevealSection } from "@/components/ui/reveal-section";
import { cn } from "@/lib/cn";
import { DASHBOARD, DEMO_DOMAIN, RANGES, type RangeKey } from "@/lib/content";

/**
 * The whole app, on the page — and working, as far as a fixture can.
 *
 * Modules span whole columns of the 12-column grid — live stat 3, chart 8,
 * lists 4, map 8 — and are divided by hairlines rather than cards-within-cards.
 * Below the large breakpoint the columns stack and those dividers move from the
 * left edge to the top, since a vertical rule between stacked blocks means
 * nothing. The design specifies the desktop reading; the stack is the fallback.
 *
 * The range switch is real: it drives every module except the map, which is
 * always "right now" whatever window you're reading.
 */

const ROW = "grid grid-cols-1 gap-6 p-6 lg:grid-cols-12";
/** A module divider that becomes a top rule once the columns stack. */
const DIVIDER = "border-t border-hairline pt-6 lg:border-t-0 lg:border-l lg:pt-0 lg:pl-6";

const SHARE_RESET_MS = 1800;

export function Dashboard() {
  const [range, setRange] = useState<RangeKey>("24H");
  const [copied, setCopied] = useState(false);
  const resetTimer = useRef<ReturnType<typeof setTimeout> | undefined>(undefined);
  const data = DASHBOARD[range];

  useEffect(() => () => clearTimeout(resetTimer.current), []);

  const share = async () => {
    try {
      await navigator.clipboard.writeText(`https://perch.sh/share/${DEMO_DOMAIN}`);
    } catch {
      // Clipboard refused (insecure context, or the user said no). The
      // confirmation is the point of the button either way.
    }
    setCopied(true);
    clearTimeout(resetTimer.current);
    resetTimer.current = setTimeout(() => setCopied(false), SHARE_RESET_MS);
  };

  return (
    <RevealSection id="dashboard" className="pt-20 pb-24 lg:pt-24 lg:pb-32">
      <Container>
        <div
          data-reveal-item="pop"
          className="overflow-hidden rounded-card border border-hairline bg-surface"
        >
          {/* Chrome */}
          <div className="flex flex-wrap items-center gap-4 border-b border-hairline px-6 py-3.5">
            <span className="inline-block size-2 rounded-[2px] bg-ink" aria-hidden="true" />
            <span className="font-display text-[15px] font-semibold">Perch</span>
            <span className="font-mono text-[12px] text-secondary">{DEMO_DOMAIN}</span>

            <div
              className="ml-auto flex overflow-hidden rounded-control border border-hairline"
              role="group"
              aria-label="Time range"
            >
              {RANGES.map((option) => (
                <button
                  key={option}
                  type="button"
                  onClick={() => setRange(option)}
                  aria-pressed={option === range}
                  className={cn(
                    "cursor-pointer border-l border-hairline px-3 py-1.5 font-mono text-[10px] tracking-[0.08em] transition-hover first:border-l-0",
                    "focus-visible:relative focus-visible:z-10 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ink/30 focus-visible:ring-inset",
                    option === range
                      ? "bg-ink text-surface"
                      : "text-secondary hover:bg-paper hover:text-ink",
                  )}
                >
                  {option}
                </button>
              ))}
            </div>

            <Button size="sm" onSurface onClick={share} aria-live="polite">
              {copied ? "Link copied" : "Share report"}
            </Button>
          </div>

          {/* Live count + the three static tiles */}
          <div className={`${ROW} border-b border-hairline sm:grid-cols-2`}>
            <div className="lg:col-span-3">
              <p className="m-0 mb-3 flex items-center gap-2">
                <LiveDot size={7} />
                <Eyebrow>LIVE · RIGHT NOW</Eyebrow>
              </p>
              <LiveCount className="block text-[64px] leading-none font-medium text-ink" />
              <p className="mt-2.5 mb-0 text-[13px] text-secondary">visitors on site</p>
            </div>
            {data.stats.map((stat) => (
              <div key={stat.label} className={`lg:col-span-3 ${DIVIDER}`}>
                <StatTile stat={stat} />
              </div>
            ))}
          </div>

          {/* Chart + top pages */}
          <div className={`${ROW} border-b border-hairline`}>
            <div className="lg:col-span-8">
              <VisitorsChart range={range} series={data.chart} />
            </div>
            <div className={`lg:col-span-4 ${DIVIDER}`}>
              <TopPages range={range} rows={data.pages} />
            </div>
          </div>

          {/* Map + sources */}
          <div className={ROW}>
            <div className="lg:col-span-8">
              <DotMap />
            </div>
            <div className={`lg:col-span-4 ${DIVIDER}`}>
              <Sources range={range} rows={data.sources} />
            </div>
          </div>
        </div>

        <p
          data-reveal-item="fade"
          className="mt-5 mb-0 flex flex-wrap items-center gap-x-4 gap-y-2"
        >
          <Eyebrow size="md">LIVE DEMO · REAL SHAPE, DEMO NUMBERS</Eyebrow>
          <Eyebrow size="md" className="text-hairline-strong">
            SWITCH THE RANGE · DRAG ACROSS THE CHART
          </Eyebrow>
        </p>
      </Container>
    </RevealSection>
  );
}
