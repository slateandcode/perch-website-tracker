import { MAZE_H, MAZE_W, routePathD, wallsPathD } from "@/lib/maze";

/**
 * The maze the headline promises you can skip, drawn on the hero's graph
 * paper. Server-rendered and static: the walls are decoration one step darker
 * than the grid, fading out on the same curve, and the solved route ships
 * fully hidden (dashoffset 1) so the page never gives the answer away — the
 * journey hook draws it behind the ball, and reduced-motion CSS shows it
 * pre-solved instead.
 *
 * Width is an odd multiple of 48 and both offsets below are 24 + 48n, which
 * lands every wall exactly on a gridline of the `50% 0`-positioned background
 * at any viewport width. Desktop centres the maze (696 = half its width);
 * below lg it shifts so the route zone — maze-x 264–528 — sits around the
 * screen's centre instead of off the left edge, and overflow-hidden crops
 * the rest.
 */
export function HeroMaze() {
  return (
    <svg
      aria-hidden="true"
      viewBox={`0 0 ${MAZE_W} ${MAZE_H}`}
      className="pointer-events-none absolute top-0 left-1/2 w-[1392px] max-w-none -translate-x-[408px] lg:-translate-x-[696px]"
    >
      <defs>
        <linearGradient id="perch-maze-fade" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#fff" />
          <stop offset="0.92" stopColor="#000" />
        </linearGradient>
        <mask id="perch-maze-mask">
          <rect width={MAZE_W} height={MAZE_H} fill="url(#perch-maze-fade)" />
        </mask>
      </defs>

      <path
        d={wallsPathD()}
        mask="url(#perch-maze-mask)"
        fill="none"
        stroke="var(--color-hairline-strong)"
        strokeWidth={1}
        strokeLinecap="square"
        opacity={0.45}
      />

      <path
        id="perch-maze-route"
        d={routePathD()}
        fill="none"
        stroke="var(--color-signal)"
        strokeWidth={2}
        strokeLinecap="round"
        strokeLinejoin="round"
        pathLength={1}
        strokeDasharray={1}
        style={{ strokeDashoffset: 1 }}
      />
    </svg>
  );
}
