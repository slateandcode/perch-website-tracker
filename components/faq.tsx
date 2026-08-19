import { Container } from "@/components/ui/container";
import { RevealSection } from "@/components/ui/reveal-section";
import { SectionIntro } from "@/components/ui/section-intro";
import { cn } from "@/lib/cn";
import { FAQ_ITEMS } from "@/lib/content";

/**
 * The questions that arrive by email before anyone signs up.
 *
 * Six answers set open at once is a wall of grey — the page has to be scrolled
 * past rather than read. So they're closed by default and open one at a time:
 * six one-line rows in a single frame, which is a list you can scan in a
 * second and a screen that stays quiet until you ask it something.
 *
 * It's native `<details>`, and the exclusive behaviour is the shared `name`
 * rather than a state hook — no client island, no JavaScript, and nothing to
 * go wrong before hydration. Where a browser is too old for exclusive
 * accordions the rows simply open independently, which is a fine thing to
 * degrade into.
 *
 * The heading moves beside the rows rather than above them, which is the one
 * section on the page that does. A row is a question and a toggle: run it the
 * full 1200px and the two ends stop belonging to each other. Putting the
 * intro in the left column takes the width back, so the toggle stays within
 * reading distance of the question it belongs to — and it's the last content
 * section, where a change of shape reads as an ending rather than a wobble.
 */

const ROW = "px-5 lg:px-7";

/** A hairline plus that loses its upright when the row opens. */
function Toggle() {
  return (
    <span aria-hidden="true" className="relative mt-[3px] size-3 shrink-0">
      <span className="absolute top-1/2 left-0 h-px w-3 -translate-y-1/2 bg-hairline-strong" />
      <span
        className={cn(
          "absolute top-0 left-1/2 h-3 w-px -translate-x-1/2 bg-hairline-strong",
          "transition-transform duration-150 ease-instrument group-open:scale-y-0",
        )}
      />
    </span>
  );
}

export function Faq() {
  return (
    <RevealSection id="faq" className="pb-24 lg:pb-32">
      <Container className="grid gap-10 lg:grid-cols-[minmax(0,330px)_minmax(0,1fr)] lg:gap-16">
        <SectionIntro
          title="Questions we actually get."
          lead="The six that come up most, answered properly. Anything else is one reply away — a person writes back, usually the same day."
          className="mb-0"
        />

        <div
          data-reveal-item="rise"
          className="overflow-hidden rounded-card border border-hairline bg-surface"
        >
          {FAQ_ITEMS.map((item, index) => (
            <details
              key={item.question}
              name="perch-faq"
              className={cn("group", index > 0 && "border-t border-hairline")}
            >
              <summary
                className={cn(
                  ROW,
                  "flex cursor-pointer list-none items-start justify-between gap-6 py-4 lg:py-[18px]",
                  "transition-hover hover:bg-paper",
                  // Safari draws its own marker even with list-style: none.
                  "[&::-webkit-details-marker]:hidden",
                  "focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ink/30 focus-visible:ring-inset",
                )}
              >
                <span className="text-[14.5px] leading-[1.45] font-medium text-pretty lg:text-[15px]">
                  {item.question}
                </span>
                <Toggle />
              </summary>

              <p
                className={cn(
                  ROW,
                  "m-0 max-w-[68ch] pb-5 text-[13.5px] leading-[1.65] text-secondary text-pretty lg:pb-6 lg:text-[14px]",
                  "animate-perch-fade",
                )}
              >
                {item.answer}
              </p>
            </details>
          ))}
        </div>
      </Container>
    </RevealSection>
  );
}
