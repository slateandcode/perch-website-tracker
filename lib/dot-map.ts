/**
 * The "WHERE · LIVE" dot map.
 *
 * The landmass is a hand-drawn 72x30 ASCII grid — treat the strings as
 * artwork: the leading and trailing spaces are load-bearing, and editing a row
 * redraws a coastline. Each '#' becomes one dot on a 4px pitch, which is why
 * the SVG viewBox is 288x120 (72*4 by 30*4).
 *
 * Both dot lists are derived once at module load. The result is deterministic,
 * so the map renders on the server and ships as static markup.
 */

const GRID = [
  "                        ########                                        ",
  "              #########  #########           ######  ####              ",
  "            ############# ########        ############################ ",
  "          ###############  ######      ############################### ",
  "          ################  ####     ####### ######################### ",
  "          ################   ##      ## ###  #######################   ",
  "           ####### #######           #  ########################       ",
  "            ############        ##   ##########################        ",
  "            ###########          # ######################## ##         ",
  "            ##########          ########################  ###          ",
  "            #########         ##########################   ##          ",
  "             ########        ############ ####### ######   #           ",
  "            ######           ###########  ###### ########              ",
  "            #####           ############# ##### ########               ",
  "             ####           ##############  ### ########               ",
  "              ###            #############  ##  ### #####  #           ",
  "               ####          ########## ###  #    ## #### ##           ",
  "                # ####        ##########           ## ########         ",
  "                 ########      ########             ###########        ",
  "                 #########      #######              ######## ###      ",
  "                  ########      #######               ###  ##          ",
  "                  ########       ######               ########         ",
  "                  ########       #####              ###########        ",
  "                   #######       ####               ############       ",
  "                   ######        ####               ############       ",
  "                   #####          ###                ##########        ",
  "                   ####           ##                   ####  ##        ",
  "                   ###            #                          ##        ",
  "                   ###                                        #        ",
  "                   ##                                                  ",
] as const;

/** Grid cells that the eight live cities are pinned to, before snapping. */
const LIVE_CITY_CELLS = [
  [21, 8],
  [13, 10],
  [36, 6],
  [37, 16],
  [50, 13],
  [63, 10],
  [61, 23],
  [26, 22],
] as const;

const CELL = 4;
/** How far a city may be nudged to land on a dot. */
const MAX_SNAP = 5;

export const MAP_VIEWBOX = { width: 72 * CELL, height: GRID.length * CELL };

export type Dot = { cx: number; cy: number };

const center = (col: number, row: number): Dot => ({
  cx: col * CELL + CELL / 2,
  cy: row * CELL + CELL / 2,
});

const isLand = (col: number, row: number) => GRID[row]?.[col] === "#";

/**
 * Nudge a city onto the nearest land cell, searching outward in rings so a pin
 * that lands a cell or two into the sea still reads as being on the coast.
 */
function snapToLand(col: number, row: number): Dot | null {
  for (let d = 0; d < MAX_SNAP; d++) {
    for (let dr = -d; dr <= d; dr++) {
      for (let dc = -d; dc <= d; dc++) {
        if (isLand(col + dc, row + dr)) return center(col + dc, row + dr);
      }
    }
  }
  return null;
}

export const LAND_DOTS: readonly Dot[] = GRID.flatMap((row, r) =>
  [...row].flatMap((cell, c) => (cell === "#" ? [center(c, r)] : [])),
);

export const LIVE_DOTS: readonly Dot[] = LIVE_CITY_CELLS.flatMap(([col, row]) => {
  const dot = snapToLand(col, row);
  return dot ? [dot] : [];
});
