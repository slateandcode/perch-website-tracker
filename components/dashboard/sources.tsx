import { Eyebrow } from "@/components/ui/eyebrow";
import type { RangeKey, SourceRow } from "@/lib/content";

/** Where the traffic came from. Hairline rows, numerals tabular. */
export function Sources({ range, rows }: { range: RangeKey; rows: readonly SourceRow[] }) {
  return (
    <div>
      <Eyebrow className="mb-3 block">SOURCES · {range}</Eyebrow>
      <div className="grid">
        {rows.map((source, index) => (
          <div
            key={source.name}
            className={`flex justify-between gap-3 py-2.5 ${
              index === rows.length - 1 ? "" : "border-b border-hairline"
            }`}
          >
            <span className="text-[13px]">{source.name}</span>
            <span className="font-mono text-[13px] tabular-nums">{source.visitors}</span>
          </div>
        ))}
      </div>
    </div>
  );
}
