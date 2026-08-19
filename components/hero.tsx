import { HeroMaze } from "@/components/hero-maze";
import { HeroWord } from "@/components/hero-word";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Container } from "@/components/ui/container";
import { Eyebrow } from "@/components/ui/eyebrow";
import { LiveDot } from "@/components/ui/live-dot";

/**
 * A single centred column on a narrower measure than the rest of the page.
 *
 * The headline is the whole hero — the typing bracket is the one thing moving,
 * and nothing sits beside it competing for the same attention. The dashboard
 * starts a screen below, so the hero doesn't have to list its own claims: the
 * page makes each of them somewhere it can also show the receipt.
 */
export function Hero() {
  return (
    <header id="top" className="relative overflow-hidden border-b border-hairline">
      {/* Graph paper, fading out before it reaches the ticker. Centred so the
          maze's gridline arithmetic holds at every width. */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 opacity-[0.32]"
        style={{
          backgroundImage:
            "linear-gradient(var(--color-hairline) 1px, transparent 1px), linear-gradient(90deg, var(--color-hairline) 1px, transparent 1px)",
          backgroundSize: "48px 48px",
          backgroundPosition: "50% 0",
          maskImage: "linear-gradient(to bottom, black 0%, transparent 88%)",
          WebkitMaskImage: "linear-gradient(to bottom, black 0%, transparent 88%)",
        }}
      />

      <HeroMaze />

      {/* The one warm spot on the page, centred behind the headline. */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute top-0 left-1/2 h-[560px] w-[900px] max-w-none -translate-x-1/2"
        style={{
          background: "radial-gradient(ellipse at center, var(--color-signal-tint) 0%, transparent 62%)",
        }}
      />

      <Container className="relative pt-20 pb-24 lg:pt-28 lg:pb-32">
        {/* The column settles in top to bottom on load — the page's one
            entrance without a scroll trigger, since it's above the fold. Pure
            CSS, so it needs no island and reduced motion switches it off. */}
        <div className="mx-auto flex max-w-[880px] flex-col items-center text-center">
          <p className="m-0 mb-8 flex flex-wrap items-center justify-center gap-2.5 animate-perch-enter">
            <Badge tone="signal">
              <LiveDot size={6} pulse={false} />
              LIVE
            </Badge>
            <Eyebrow size="md" className="font-medium">
              PRIVACY-FIRST WEB ANALYTICS
            </Eyebrow>
          </p>

          <h1
            className="m-0 font-display text-[40px] leading-[1.06] font-semibold tracking-[-0.02em] text-balance animate-perch-enter sm:text-[54px] lg:text-[64px]"
            style={{ animationDelay: "120ms" }}
          >
            Check your analytics without
            <br />
            <span className="text-[34px] sm:text-[46px] lg:text-[56px]">
              <span className="font-mono font-medium tracking-normal text-secondary">
                [&nbsp;
              </span>
              <HeroWord />
              <span
                aria-hidden="true"
                className="ml-1.5 inline-block h-[28px] w-[15px] align-[-3px] bg-signal animate-perch-caret sm:h-[38px] sm:w-[20px] lg:h-[46px] lg:w-[24px] lg:align-[-4px]"
              />
              <span className="font-mono font-medium tracking-normal text-secondary">
                &nbsp;]
              </span>
            </span>
          </h1>

          <p
            className="mt-8 mb-0 max-w-[56ch] text-[16px] leading-[1.65] text-secondary text-pretty animate-perch-enter"
            style={{ animationDelay: "240ms" }}
          >
            Every number that matters, on one screen. No cookies, so no banner. No 400 menus, so
            no learning curve. Add one line of script and start reading.
          </p>

          <div
            className="mt-10 flex flex-wrap items-center justify-center gap-3 animate-perch-enter"
            style={{ animationDelay: "360ms" }}
          >
            <Button size="lg">Start counting — free</Button>
            <Button size="lg" variant="dark">
              See the live demo
            </Button>
          </div>

          <p className="mt-7 mb-0 animate-perch-enter" style={{ animationDelay: "480ms" }}>
            <Eyebrow size="md">NO CARD · 3 MIN SETUP · CANCEL BY DELETING ONE LINE</Eyebrow>
          </p>
        </div>
      </Container>
    </header>
  );
}
