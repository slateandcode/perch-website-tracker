import { Container } from "@/components/ui/container";
import { Eyebrow } from "@/components/ui/eyebrow";

const FOOTER_LINKS = [
  { label: "DEMO", href: "#dashboard" },
  { label: "COMPARE", href: "#compare" },
  { label: "HOW IT WORKS", href: "#how" },
  { label: "WHAT WE SEND", href: "#payload" },
  { label: "PRICING", href: "#pricing" },
  { label: "FAQ", href: "#faq" },
] as const;

export function SiteFooter() {
  return (
    <footer className="border-t border-hairline">
      <Container className="flex flex-wrap items-center justify-between gap-6 py-6">
        <Eyebrow size="md">PERCH · PRIVACY-FIRST ANALYTICS · 2026</Eyebrow>
        {/* Wraps between links, never inside one — six labels don't fit a
            phone on one line, and "HOW / IT / WORKS" is not a link. */}
        <div className="flex flex-wrap gap-x-5 gap-y-2.5">
          {FOOTER_LINKS.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className="whitespace-nowrap text-secondary no-underline transition-hover hover:text-ink hover:no-underline"
            >
              <Eyebrow size="md" tone="inherit">
                {link.label}
              </Eyebrow>
            </a>
          ))}
        </div>
      </Container>
    </footer>
  );
}
