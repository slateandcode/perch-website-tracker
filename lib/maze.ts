/**
 * The hero maze, hand-authored on the hero's own 48px graph paper.
 *
 * Everything here is in gridline units — multiply by MAZE_CELL for pixels.
 * The maze is 29 columns wide because an odd multiple of 48, centred the same
 * way as the hero's `background-position: 50% 0` grid, lands its edges exactly
 * on gridlines at every viewport width. Alignment is arithmetic, not JS.
 *
 * The route is the visual pun the headline sets up: it threads straight-ish
 * down the left-of-centre while dead ends crowd the outer thirds — you get
 * through *without* the maze. Its y never decreases (down, left, right moves
 * only): the ball is always making progress, never doubling back.
 *
 * The centre columns stay nearly empty on purpose: that's where the headline
 * sits, and it should read as set on clean paper.
 */

export const MAZE_CELL = 48;
export const MAZE_COLS = 29; // odd multiple — see alignment note above
export const MAZE_ROWS = 12;
export const MAZE_W = MAZE_COLS * MAZE_CELL; // 1392
export const MAZE_H = MAZE_ROWS * MAZE_CELL; // 576

type Wall = { readonly x1: number; readonly y1: number; readonly x2: number; readonly y2: number };

/**
 * Wall segments in gridline units. Grouped by what they do; the route was
 * checked against every one of these — nothing crosses it.
 */
export const MAZE_WALLS: readonly Wall[] = [
  // Top border, with gaps — the one at columns 9–10 is the entrance.
  { x1: 0, y1: 0, x2: 7, y2: 0 },
  { x1: 10, y1: 0, x2: 15, y2: 0 },
  { x1: 17, y1: 0, x2: 24, y2: 0 },
  // Side border fragments.
  { x1: 0, y1: 0, x2: 0, y2: 3 },
  { x1: 0, y1: 5, x2: 0, y2: 9 },
  { x1: 29, y1: 0, x2: 29, y2: 4 },
  { x1: 29, y1: 6, x2: 29, y2: 10 },

  // Entrance corridor and the walls the route threads between.
  { x1: 9, y1: 0, x2: 9, y2: 2 },
  { x1: 10, y1: 0, x2: 10, y2: 1 },
  { x1: 10, y1: 1, x2: 12, y2: 1 },
  { x1: 7, y1: 1, x2: 9, y2: 1 },
  { x1: 7, y1: 2, x2: 7, y2: 4 },
  { x1: 8, y1: 2, x2: 8, y2: 3 },
  { x1: 8, y1: 3, x2: 10, y2: 3 },
  { x1: 9, y1: 2, x2: 9, y2: 3 },
  { x1: 11, y1: 3, x2: 11, y2: 5 },
  { x1: 10, y1: 4, x2: 10, y2: 5 },
  { x1: 8, y1: 5, x2: 10, y2: 5 },
  { x1: 8, y1: 6, x2: 8, y2: 7 },
  { x1: 9, y1: 6, x2: 9, y2: 8 },
  { x1: 5, y1: 7, x2: 8, y2: 7 },
  { x1: 5, y1: 8, x2: 5, y2: 10 },
  { x1: 6, y1: 8, x2: 6, y2: 9 },
  { x1: 7, y1: 9, x2: 7, y2: 11 },
  { x1: 4, y1: 10, x2: 5, y2: 10 },
  // Exit corridor, columns 5–6 down to the bottom edge.
  { x1: 5, y1: 11, x2: 5, y2: 12 },
  { x1: 6, y1: 11, x2: 6, y2: 12 },

  // Dead ends, left third.
  { x1: 2, y1: 2, x2: 2, y2: 4 },
  { x1: 2, y1: 2, x2: 4, y2: 2 },
  { x1: 4, y1: 2, x2: 4, y2: 3 },
  { x1: 1, y1: 5, x2: 3, y2: 5 },
  { x1: 3, y1: 5, x2: 3, y2: 7 },
  { x1: 0, y1: 8, x2: 2, y2: 8 },
  { x1: 2, y1: 8, x2: 2, y2: 9 },

  // Sparse hints across the middle band, above the headline.
  { x1: 13, y1: 1, x2: 13, y2: 2 },
  { x1: 17, y1: 1, x2: 19, y2: 1 },
  { x1: 19, y1: 1, x2: 19, y2: 2 },

  // Dead ends, right third.
  { x1: 24, y1: 1, x2: 24, y2: 3 },
  { x1: 24, y1: 1, x2: 26, y2: 1 },
  { x1: 26, y1: 1, x2: 26, y2: 2 },
  { x1: 23, y1: 2, x2: 23, y2: 4 },
  { x1: 27, y1: 3, x2: 29, y2: 3 },
  { x1: 26, y1: 5, x2: 28, y2: 5 },
  { x1: 26, y1: 5, x2: 26, y2: 7 },
  { x1: 24, y1: 6, x2: 24, y2: 8 },
  { x1: 24, y1: 8, x2: 26, y2: 8 },
  { x1: 27, y1: 7, x2: 27, y2: 9 },
  { x1: 22, y1: 9, x2: 22, y2: 11 },
  { x1: 22, y1: 9, x2: 24, y2: 9 },
  { x1: 25, y1: 10, x2: 27, y2: 10 },
  { x1: 27, y1: 10, x2: 27, y2: 12 },
];

/**
 * The solved route as cell-centre waypoints (col, row). Enters the top edge
 * at column 9, exits the bottom edge at column 5. y never decreases.
 */
export const MAZE_ROUTE: readonly { readonly x: number; readonly y: number }[] = [
  { x: 9, y: 0 },
  { x: 9, y: 1 },
  { x: 7, y: 1 },
  { x: 7, y: 3 },
  { x: 10, y: 3 },
  { x: 10, y: 5 },
  { x: 8, y: 5 },
  { x: 8, y: 7 },
  { x: 5, y: 7 },
  { x: 5, y: 9 },
  { x: 6, y: 9 },
  { x: 6, y: 10 },
  { x: 5, y: 10 },
  { x: 5, y: 11 },
];

/** One compound path for every wall segment. */
export function wallsPathD(): string {
  return MAZE_WALLS.map(
    (w) => `M ${w.x1 * MAZE_CELL} ${w.y1 * MAZE_CELL} L ${w.x2 * MAZE_CELL} ${w.y2 * MAZE_CELL}`,
  ).join(" ");
}

/**
 * The route as one polyline through cell centres, extended to the top and
 * bottom edges so the ball visibly enters and leaves the maze.
 */
export function routePathD(): string {
  const cx = (c: number) => c * MAZE_CELL + MAZE_CELL / 2;
  const first = MAZE_ROUTE[0];
  const last = MAZE_ROUTE[MAZE_ROUTE.length - 1];
  if (!first || !last) return "";
  const points = MAZE_ROUTE.map((p) => `L ${cx(p.x)} ${cx(p.y)}`).join(" ");
  return `M ${cx(first.x)} 0 ${points} L ${cx(last.x)} ${MAZE_H}`;
}
