import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Container } from "@/components/ui/container";
import { Eyebrow } from "@/components/ui/eyebrow";
import { RevealSection } from "@/components/ui/reveal-section";
import { SectionIntro } from "@/components/ui/section-intro";
import { cn } from "@/lib/cn";
import { PLANS, PRICING_FOOTNOTE, type Plan } from "@/lib/content";

/**
 * Three plans, named for where a bird sits rather than for a market segment.
 *
 * Each card is a stack of blocks divided by full-width hairlines — who it's
 * for, what it costs, what you get, what it adds, the button — rather than one
 * undifferentiated column of text. Every block keeps the same internal rhythm,
 * so the three cards line up row for row and can be read across as a
 * comparison instead of three separate pitches.
 *
 * The popular one is marked with a border, a tinted head and a badge. Nothing
 * on this page changes size to get attention.
 */

/** One block of the stack. The hairline belongs to the block above it. */
function Block({
  children,
  className,
  divide = true,
}: {
  children: React.ReactNode;
  className?: string;
  divide?: boolean;
}) {
  return (
    <div className={cn("px-7 py-7", divide && "border-b border-hairline", className)}>
      {children}
    </div>
  );
}

function PlanCard({ plan }: { plan: Plan }) {
  return (
    <div
      data-reveal-item="pop"
      className={cn(
        "flex flex-col overflow-hidden rounded-card border bg-surface",
        plan.popular ? "border-signal" : "border-hairline",
      )}
    >
      {/* Who it's for. */}
      <Block className={cn("text-center", plan.popular && "bg-signal-tint")}>
        {/* Reserved once the cards are side by side, so the three plan names
            sit on one line across the row. Stacked, an empty slot is just a
            gap, so it collapses. */}
        <div
          className={cn(
            "flex items-center justify-center lg:mb-5 lg:h-6",
            plan.popular && "mb-5",
          )}
        >
          {plan.popular && <Badge tone="signal">MOST POPULAR</Badge>}
        </div>
        <Eyebrow size="md" tone={plan.popular ? "signal" : "ink"} className="font-semibold">
          {plan.name}
        </Eyebrow>
        <p className="mt-3.5 mb-0 min-h-[2.9em] text-[13.5px] leading-[1.45] text-secondary text-pretty">
          {plan.tagline}
        </p>
      </Block>

      {/* What it costs. Fixed line box, so a word-priced plan keeps every block
          below it level with the two figure-priced ones. */}
      <Block className="text-center">
        <p className="m-0 flex h-[46px] items-center justify-center font-mono leading-none font-medium tabular-nums">
          {/* A word doesn't get to be as big as a figure. */}
          <span className={plan.price.startsWith("$") ? "text-[46px]" : "text-[32px]"}>
            {plan.price}
          </span>
        </p>
        <p className="mt-4 mb-0 text-[13px] leading-[1.5] text-secondary">{plan.priceCaption}</p>
        {plan.note && (
          <p className="mt-1.5 mb-0 text-[12px] leading-[1.5] text-hairline-strong">{plan.note}</p>
        )}
      </Block>

      {/* The three limits, in the same order on every card. */}
      <Block>
        <dl className="m-0 grid gap-3.5">
          {plan.limits.map((limit) => (
            <div key={limit.label} className="flex items-baseline justify-between gap-4">
              <dt>
                <Eyebrow>{limit.label}</Eyebrow>
              </dt>
              <dd className="m-0 text-right font-mono text-[13px] tabular-nums">{limit.value}</dd>
            </div>
          ))}
        </dl>
      </Block>

      {/* What it adds. Grows, so the buttons meet at the floor. */}
      <Block className="flex-1" divide={false}>
        <ul className="m-0 grid list-none gap-3 p-0">
          {plan.features.map((feature) => (
            <li key={feature} className="flex gap-2.5 text-[13.5px] leading-[1.5]">
              <span
                aria-hidden="true"
                className="mt-[7px] size-[5px] shrink-0 rounded-[1px] bg-signal"
              />
              {feature}
            </li>
          ))}
        </ul>
      </Block>

      <Block divide={false} className="pt-0">
        <Button
          size="lg"
          variant={plan.popular ? "primary" : "secondary"}
          onSurface
          className="w-full"
        >
          {plan.cta}
        </Button>
      </Block>
    </div>
  );
}

export function Pricing() {
  return (
    <RevealSection id="pricing" className="pb-24 lg:pb-32">
      <Container>
        <SectionIntro
          title="Pick a perch."
          lead="Start free and stay there as long as it fits. Move up only when the traffic does — never because a number you need is behind a tier."
        />

        <div className="grid items-stretch gap-6 lg:grid-cols-3">
          {PLANS.map((plan) => (
            <PlanCard key={plan.name} plan={plan} />
          ))}
        </div>

        <p
          data-reveal-item="fade"
          className="mt-10 mb-0 max-w-[68ch] text-[13px] leading-[1.6] text-secondary"
        >
          {PRICING_FOOTNOTE}
        </p>
      </Container>
    </RevealSection>
  );
}
