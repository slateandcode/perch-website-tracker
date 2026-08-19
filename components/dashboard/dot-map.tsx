import { Eyebrow } from "@/components/ui/eyebrow";
import { LIVE_CITIES_LABEL } from "@/lib/content";
import { LAND_DOTS, LIVE_DOTS, MAP_VIEWBOX } from "@/lib/dot-map";

/**
 * The landmass sits a step lighter than hairline so the live cities read as the
 * only thing on the map worth looking at. It's the one value on the page outside
 * the seven colour tokens, and it exists only here.
 */
const LANDMASS = "#CBD0D5";

/**
 * The cities breathe rather than flash: a halo out to 3x over 3.4s, the pin
 * brightening underneath it, and every city offset from the last so the map
 * never blinks all at once.
 */
const STAGGER_S = 0.41;

export function DotMap() {
  return (
    <div>
      <div className="mb-4 flex items-baseline justify-between gap-4">
        <Eyebrow>WHERE · LIVE</Eyebrow>
        <Eyebrow tone="signal">{LIVE_CITIES_LABEL}</Eyebrow>
      </div>
      <svg
        viewBox={`0 0 ${MAP_VIEWBOX.width} ${MAP_VIEWBOX.height}`}
        className="block h-auto w-full"
        role="img"
        aria-label="World map with live visitors in eight cities right now"
      >
        <g fill={LANDMASS}>
          {LAND_DOTS.map((dot) => (
            <circle key={`${dot.cx}-${dot.cy}`} cx={dot.cx} cy={dot.cy} r="1.3" />
          ))}
        </g>

        <g fill="var(--color-signal)">
          {LIVE_DOTS.map((dot, index) => {
            const delay = `${(index * STAGGER_S).toFixed(2)}s`;
            return (
              <g key={`${dot.cx}-${dot.cy}`}>
                <circle
                  cx={dot.cx}
                  cy={dot.cy}
                  r="3.4"
                  opacity="0"
                  className="origin-fill-center animate-perch-city-halo"
                  style={{ animationDelay: delay }}
                />
                <circle
                  cx={dot.cx}
                  cy={dot.cy}
                  r="2.4"
                  className="animate-perch-city-core"
                  style={{ animationDelay: delay }}
                />
              </g>
            );
          })}
        </g>
      </svg>
    </div>
  );
}
