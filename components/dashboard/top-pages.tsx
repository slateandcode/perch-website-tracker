import { Eyebrow } from "@/components/ui/eyebrow";
import type { PageRow, RangeKey } from "@/lib/content";

/** Top pages, each with a 3px ink bar scaled against the busiest page. */
export function TopPages({ range, rows }: { range: RangeKey; rows: readonly PageRow[] }) {
  return (
    <div>
      <Eyebrow className="mb-4 block">TOP PAGES · {range}</Eyebrow>
      <div className="grid gap-3.5">
        {rows.map((page) => (
          <div key={page.path} className="group">
            <div className="mb-1.5 flex items-baseline justify-between gap-3">
              <span className="font-mono text-[12px] text-secondary transition-hover group-hover:text-ink">
                {page.path}
              </span>
              <span className="font-mono text-[12px] tabular-nums">{page.views}</span>
            </div>
            <div className="h-[3px] rounded-[2px] bg-wash">
              <div
                className="h-[3px] rounded-[2px] bg-ink transition-[width,background-color] duration-500 ease-instrument group-hover:bg-signal"
                style={{ width: `${page.share}%` }}
              />
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
