"use client";

import { useState } from "react";
import { Eyebrow } from "@/components/ui/eyebrow";
import type { RangeKey, Series } from "@/lib/content";

/**
 * Visitors over the selected window.
 *
 * Drawn in ink on a hairline grid — the only green is the wash under the line,
 * the dot marking "now", and the crosshair you pull across it. Axis text lives
 * inside the SVG so it scales with the plot.
 */

const VIEW = { w: 720, h: 220 };
/** Room at the top for the highest grid label, at the bottom for the hour marks. */
const PLOT = { top: 16, bottom: 194, left: 14, right: 706 };
/** Geist Mono at 10px. Exact enough to size a tooltip without measuring. */
const CHAR_W = 6;
/** The right end of the axis belongs to "NOW"; ticks keep out of it. */
const NOW_X = VIEW.w - 32;

function pointsFor(series: Series) {
  const step = (PLOT.right - PLOT.left) / Math.max(1, series.values.length - 1);
  return series.values.map((value, index) => ({
    x: PLOT.left + index * step,
    y: PLOT.bottom - (value / series.max) * (PLOT.bottom - PLOT.top),
    value,
    label: series.labels[index] ?? "",
  }));
}

export function VisitorsChart({ range, series }: { range: RangeKey; series: Series }) {
  const [hovered, setHovered] = useState<number | null>(null);
  const points = pointsFor(series);
  const last = points[points.length - 1];
  const active = hovered === null ? null : points[hovered];

  const line = points.map((p) => `${p.x.toFixed(1)},${p.y.toFixed(1)}`).join(" ");
  const area = `${PLOT.left},${PLOT.bottom} ${line} ${PLOT.right},${PLOT.bottom}`;

  const track = (event: React.PointerEvent<SVGRectElement>) => {
    const rect = event.currentTarget.getBoundingClientRect();
    const ratio = (event.clientX - rect.left) / rect.width;
    const index = Math.round(ratio * (points.length - 1));
    setHovered(Math.min(points.length - 1, Math.max(0, index)));
  };

  // Tooltip, clamped so it never hangs off either edge of the plot.
  const readout = active ? `${active.label} · ${active.value.toLocaleString("en-US")}` : "";
  const tipW = readout.length * CHAR_W + 16;
  const tipX = active ? Math.min(PLOT.right - tipW, Math.max(0, active.x - tipW / 2)) : 0;

  return (
    <div>
      <div className="mb-4 flex items-baseline justify-between gap-4">
        <Eyebrow>VISITORS · {range}</Eyebrow>
        <Eyebrow>{series.peak}</Eyebrow>
      </div>
      <svg
        viewBox={`0 0 ${VIEW.w} ${VIEW.h}`}
        className="block h-auto w-full touch-pan-y"
        role="img"
        aria-label={`Visitors over the last ${range}. ${series.peak.toLowerCase()}.`}
      >
        <defs>
          <linearGradient id="perch-chart-wash" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="var(--color-signal)" stopOpacity="0.13" />
            <stop offset="100%" stopColor="var(--color-signal)" stopOpacity="0" />
          </linearGradient>
        </defs>

        {series.grid.map((value) => {
          const y = PLOT.bottom - (value / series.max) * (PLOT.bottom - PLOT.top);
          return (
            <g key={value}>
              <line x1="0" y1={y} x2={VIEW.w} y2={y} stroke="var(--color-hairline)" strokeWidth="1" />
              <text
                x="0"
                y={y - 6}
                fontFamily="var(--font-mono)"
                fontSize="10"
                fill="var(--color-secondary)"
              >
                {value.toLocaleString("en-US")}
              </text>
            </g>
          );
        })}
        <line
          x1="0"
          y1={PLOT.bottom}
          x2={VIEW.w}
          y2={PLOT.bottom}
          stroke="var(--color-hairline)"
          strokeWidth="1"
        />

        <g fontFamily="var(--font-mono)" fontSize="10" fill="var(--color-secondary)">
          {series.ticks.map((tick) => {
            const x = points[tick.at]?.x ?? 0;
            // A month's worth of days puts the last tick right where NOW sits.
            if (x + tick.label.length * CHAR_W > NOW_X - 8) return null;
            return (
              <text key={tick.label} x={x} y={VIEW.h - 4}>
                {tick.label}
              </text>
            );
          })}
        </g>

        {/* Keyed on range so both re-run: the wash fades, the line redraws. */}
        <polygon key={`area-${range}`} points={area} fill="url(#perch-chart-wash)" className="animate-perch-fade" />
        <polyline
          key={`line-${range}`}
          points={line}
          fill="none"
          stroke="var(--color-ink)"
          strokeWidth="1.5"
          strokeLinejoin="round"
          strokeLinecap="round"
          pathLength={1}
          strokeDasharray={1}
          className="animate-perch-draw"
        />

        {last && (
          <>
            <circle cx={last.x} cy={last.y} r="3.5" fill="var(--color-signal)" />
            <text
              x={NOW_X}
              y={VIEW.h - 4}
              fontFamily="var(--font-mono)"
              fontSize="10"
              fill="var(--color-signal)"
            >
              NOW
            </text>
          </>
        )}

        {active && (
          <g pointerEvents="none">
            <line
              x1={active.x}
              y1={PLOT.top - 6}
              x2={active.x}
              y2={PLOT.bottom}
              stroke="var(--color-signal)"
              strokeWidth="1"
              strokeDasharray="3 3"
            />
            <circle
              cx={active.x}
              cy={active.y}
              r="4"
              fill="var(--color-ink)"
              stroke="var(--color-surface)"
              strokeWidth="1.5"
            />
            <rect
              x={tipX}
              y="0"
              width={tipW}
              height="20"
              rx="4"
              fill="var(--color-ink)"
            />
            <text
              x={tipX + 8}
              y="14"
              fontFamily="var(--font-mono)"
              fontSize="10"
              fill="var(--color-terminal-ink)"
            >
              {readout}
            </text>
          </g>
        )}

        <rect
          x="0"
          y="0"
          width={VIEW.w}
          height={VIEW.h}
          fill="transparent"
          onPointerMove={track}
          onPointerLeave={() => setHovered(null)}
        />
      </svg>
    </div>
  );
}
