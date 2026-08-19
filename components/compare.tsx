import { Container } from "@/components/ui/container";
import { Eyebrow } from "@/components/ui/eyebrow";
import { RevealSection } from "@/components/ui/reveal-section";
import { SectionIntro } from "@/components/ui/section-intro";
import { cn } from "@/lib/cn";
import { COMPARE_COLUMNS, COMPARE_FOOTNOTE, COMPARE_ROWS } from "@/lib/content";

/**
 * The same eight questions, asked of three tools.
 *
 * The Perch column is tinted rather than bolded, and the two colours do the
 * arguing: green where a row is the reason someone switches, red on the places
 * the incumbent actually costs you something. Everything else stays ink, so
 * the coloured cells are still countable at a glance.
 *
 * It stays a table at every width. Reflowing it into stacked blocks on a phone
 * technically fits, but it stops being a comparison — you read three separate
 * lists and hold them in your head. So instead the columns keep a width they
 * can actually set type in (`min-w`), the board scrolls sideways under the
 * thumb, and the question column is pinned to the left edge so you never lose
 * what you're comparing. Nothing shrinks below its readable size; the viewport
 * moves instead.
 */

/**
 * Column geometry. The question column is fixed because it's the pinned one,
 * and the pair of them is narrower than a phone on purpose: the third column
 * has to break the right edge, or a board that scrolls looks like a board that
 * ended. Every width here is a floor, never a shrink — the viewport moves
 * instead of the type.
 */
const QUESTION_W = "w-[150px] min-w-[150px] sm:w-[170px] sm:min-w-[170px]";
const VALUE_W = "min-w-[174px] md:w-[26%] md:min-w-0";
const PAD = "px-4 py-3.5 sm:px-5 sm:py-4";
const RULE = "border-l border-hairline";

/**
 * The pinned column sits over scrolling cells, so it needs its own opaque
 * ground — and the hairline has to travel with it rather than stay on the cell
 * underneath, which would scroll out from under the shadow.
 */
const PINNED = "sticky left-0 z-10 bg-surface after:absolute after:inset-y-0 after:right-0 after:w-px after:bg-hairline";

export function Compare() {
  const perchIndex = COMPARE_COLUMNS.length - 1;

  return (
    <RevealSection id="compare" className="pb-24 lg:pb-32">
      <Container>
        <SectionIntro
          title="Compared with what you're using now."
          lead="Same questions, asked of the tool you already have, the lighter one you nearly switched to, and this one."
        />

        {/* Said before the table rather than after it, and it names what's out
            there — "scroll" is an instruction, "Perch is over there" is a
            reason. Only where the board actually overflows by a column. */}
        <p data-reveal-item="fade" className="m-0 mb-3 flex justify-end sm:hidden">
          <Eyebrow className="text-hairline-strong">SCROLL FOR PERCH →</Eyebrow>
        </p>

        {/* A scroll region needs to be reachable by keyboard, or the columns
            past the fold are only available to a thumb. */}
        <div
          role="region"
          aria-label="Analytics tools compared"
          tabIndex={0}
          data-reveal-item="rise"
          className={cn(
            "overflow-x-auto rounded-card border border-hairline bg-surface",
            "focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ink/30 focus-visible:ring-offset-2 focus-visible:ring-offset-paper",
          )}
        >
          <table className="w-full border-collapse text-left">
            <caption className="sr-only">
              Google Analytics 4, other lightweight analytics and Perch compared across eight
              questions. Scrolls horizontally on narrow screens.
            </caption>

            <thead>
              <tr className="border-b border-hairline">
                <th scope="col" className={cn(PAD, QUESTION_W, PINNED, "md:w-[22%] md:min-w-0")}>
                  <Eyebrow>QUESTION</Eyebrow>
                </th>
                {COMPARE_COLUMNS.map((column, index) => {
                  const isPerch = index === perchIndex;
                  return (
                    <th
                      scope="col"
                      key={column}
                      className={cn(
                        PAD,
                        RULE,
                        VALUE_W,
                        "align-bottom",
                        isPerch && "border-t-2 border-t-signal bg-signal-tint",
                      )}
                    >
                      <Eyebrow tone={isPerch ? "signal" : "secondary"}>{column}</Eyebrow>
                    </th>
                  );
                })}
              </tr>
            </thead>

            <tbody>
              {COMPARE_ROWS.map((row, rowIndex) => {
                const last = rowIndex === COMPARE_ROWS.length - 1;
                return (
                  <tr key={row.label} className={cn(!last && "border-b border-hairline")}>
                    <th
                      scope="row"
                      className={cn(
                        PAD,
                        QUESTION_W,
                        PINNED,
                        "md:w-[22%] md:min-w-0",
                        "align-middle text-[13.5px] leading-[1.4] font-normal text-secondary",
                      )}
                    >
                      {row.label}
                    </th>

                    {row.cells.map((cell, cellIndex) => {
                      const isPerch = cellIndex === perchIndex;
                      return (
                        <td
                          key={COMPARE_COLUMNS[cellIndex]}
                          className={cn(
                            PAD,
                            RULE,
                            VALUE_W,
                            "align-middle text-[13.5px] leading-[1.45]",
                            isPerch && "bg-signal-tint/55",
                            cell.tone === "warning" && "text-warning",
                            cell.tone === "signal" && "font-medium text-ink",
                          )}
                        >
                          {cell.tone === "signal" && (
                            <span
                              aria-hidden="true"
                              className="mr-2 inline-block size-[5px] rounded-[1px] bg-signal align-[3px]"
                            />
                          )}
                          {cell.text}
                        </td>
                      );
                    })}
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>

        <p
          data-reveal-item="fade"
          className="mt-5 mb-0 max-w-[62ch] text-[13px] leading-[1.6] text-secondary"
        >
          {COMPARE_FOOTNOTE}
        </p>
      </Container>
    </RevealSection>
  );
}
