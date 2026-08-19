import type { ReactNode } from "react";
import { Container } from "@/components/ui/container";
import { Eyebrow } from "@/components/ui/eyebrow";
import { LiveCount } from "@/components/ui/live-count";
import { LiveDot } from "@/components/ui/live-dot";
import { RevealSection } from "@/components/ui/reveal-section";
import { SectionIntro } from "@/components/ui/section-intro";
import { DEMO_DOMAIN, FLOW_STEPS, type FlowStep } from "@/lib/content";

/**
 * What happens between pasting the line and reading the number.
 *
 * Two panels, because the claim is two things: a line in and a number out.
 * Anything a third card would have carried — what the ping contains, what it
 * leaves behind — is a fact about the request, not a step you take, so it lives
 * in the payload section below where it can be shown in full.
 *
 * Two panels also means each one can be twice the card it was: the whole panel
 * is the step, with the number set as a plate at the top, the claim as a real
 * headline, and the evidence — the actual line, the actual counter — sitting
 * under a rule in a fixed-height well so the two halves stay level.
 *
 * The one moving thing is the rail between them, where pageviews travel from
 * the line to the count. It's the one place on the page where the animation is
 * the explanation rather than decoration, so it earns the movement — and with
 * motion off it still reads as two numbered steps and a connector.
 */

const DOT_DELAYS = [0, 1.15, 2.3];

/** Pageviews in transit. Horizontal between panels, vertical once they stack. */
function Rail() {
  return (
    <>
      <div
        aria-hidden="true"
        data-reveal-item="fade"
        className="relative mx-auto h-14 w-px shrink-0 bg-hairline lg:hidden"
      >
        {DOT_DELAYS.map((delay) => (
          <span
            key={delay}
            className="absolute left-1/2 size-[5px] -translate-x-1/2 rounded-full bg-signal animate-perch-flow-y"
            style={{ animationDelay: `${delay}s` }}
          />
        ))}
      </div>

      <div
        aria-hidden="true"
        data-reveal-item="fade"
        className="relative hidden h-px w-16 shrink-0 self-center bg-hairline lg:block xl:w-24"
      >
        {DOT_DELAYS.map((delay) => (
          <span
            key={delay}
            className="absolute top-1/2 size-[5px] -translate-y-1/2 rounded-full bg-signal animate-perch-flow-x"
            style={{ animationDelay: `${delay}s` }}
          />
        ))}
      </div>
    </>
  );
}

function Panel({ step, children }: { step: FlowStep; children: ReactNode }) {
  return (
    <div
      data-reveal-item="pop"
      className="flex min-w-0 flex-1 flex-col rounded-card border border-hairline bg-surface p-7 lg:p-9"
    >
      <div className="flex items-center gap-4">
        {/* The step number as a plate, not a circle — same square vocabulary as
            the logo mark and the signal squares in the table. */}
        <span className="flex size-9 shrink-0 items-center justify-center rounded-chip bg-ink font-mono text-[13px] font-medium text-surface tabular-nums">
          {step.step}
        </span>
        <Eyebrow size="md">{step.eyebrow}</Eyebrow>
      </div>

      <h3 className="mt-7 mb-0 font-display text-[24px] leading-[1.2] font-semibold tracking-[-0.01em] lg:text-[27px]">
        {step.title}
      </h3>
      <p className="mt-4 mb-0 max-w-[44ch] text-[14.5px] leading-[1.65] text-secondary text-pretty">
        {step.body}
      </p>

      {/* The evidence. Fixed well, so both panels rule at the same height. */}
      <div className="mt-8 flex min-h-[150px] flex-1 items-center border-t border-hairline pt-8">
        {children}
      </div>

      <ul className="m-0 mt-7 flex list-none flex-wrap gap-x-3 gap-y-2 p-0">
        {step.meta.map((fact) => (
          <li key={fact} className="rounded-chip bg-wash px-2 py-1">
            <Eyebrow>{fact}</Eyebrow>
          </li>
        ))}
      </ul>
    </div>
  );
}

/** Step one: the line itself, sitting in the page's own paper. */
function ScriptVisual() {
  return (
    <pre className="m-0 w-full overflow-x-auto rounded-chip border border-hairline bg-paper px-4 py-4 font-mono text-[12px] leading-[1.8] text-secondary">
      <span className="text-ink">{"<script"}</span>
      {" defer\n  src="}
      <span className="text-signal">{'"https://perch.sh/p.js"'}</span>
      {"\n  data-site="}
      <span className="text-signal">{`"${DEMO_DOMAIN}"`}</span>
      <span className="text-ink">{">"}</span>
      {"\n"}
      <span className="text-ink">{"</script>"}</span>
    </pre>
  );
}

/** Step two: the arrival — the same count every other module is reading. */
function ScreenVisual() {
  return (
    <div className="w-full">
      <p className="m-0 mb-3 flex items-center gap-2">
        <LiveDot size={7} />
        <Eyebrow>LIVE · RIGHT NOW</Eyebrow>
      </p>
      <LiveCount className="block text-[56px] leading-none font-medium lg:text-[64px]" />
      <p className="mt-3 mb-0 text-[13px] text-secondary">
        visitors on <span className="font-mono">{DEMO_DOMAIN}</span>, this second
      </p>
    </div>
  );
}

const VISUALS = {
  script: <ScriptVisual />,
  screen: <ScreenVisual />,
} as const;

export function Flow() {
  const [paste, read] = FLOW_STEPS;

  return (
    <RevealSection id="how" className="pb-24 lg:pb-32">
      <Container>
        <SectionIntro
          title="One line in. One number out."
          lead="Two steps, because there are two things to do. Everything else — the request, the counting, the part where a normal analytics tool asks you to name an event — happens without you."
        />

        <div className="flex flex-col lg:flex-row lg:items-stretch">
          <Panel step={paste}>{VISUALS[paste.key]}</Panel>
          <Rail />
          <Panel step={read}>{VISUALS[read.key]}</Panel>
        </div>
      </Container>
    </RevealSection>
  );
}
