import { Button } from "@/components/ui/button";
import { Container } from "@/components/ui/container";
import { Eyebrow } from "@/components/ui/eyebrow";
import { LiveCount } from "@/components/ui/live-count";
import { LiveDot } from "@/components/ui/live-dot";
import { NAV_LINKS } from "@/lib/content";

export function SiteNav() {
  return (
    <nav className="sticky top-0 z-50 border-b border-hairline bg-paper nav-scroll-shadow">
      <Container className="flex h-14 items-center gap-4 lg:gap-8">
        <a
          href="#top"
          className="flex shrink-0 items-center gap-2.5 no-underline hover:no-underline"
        >
          <span className="inline-block size-2.5 rounded-[2px] bg-ink" aria-hidden="true" />
          <span className="font-display text-[17px] font-semibold tracking-[-0.01em]">Perch</span>
          <Eyebrow size="md" className="ml-0.5">
            V1.0
          </Eyebrow>
        </a>

        <div className="ml-auto hidden items-center gap-5 lg:flex">
          {NAV_LINKS.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className="text-secondary no-underline transition-hover hover:text-ink hover:no-underline"
            >
              <Eyebrow size="md" tone="inherit">
                {link.label}
              </Eyebrow>
            </a>
          ))}
        </div>

        {/* Live readout — the same count the dashboard shows. */}
        <div className="ml-auto flex items-center gap-2 rounded-control border border-hairline bg-surface px-2.5 py-1 lg:ml-0">
          <LiveDot size={7} />
          <LiveCount className="text-[12px] font-medium" />
          <Eyebrow>LIVE</Eyebrow>
        </div>

        <Button>Start free</Button>
      </Container>
    </nav>
  );
}
