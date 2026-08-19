import { Compare } from "@/components/compare";
import { Dashboard } from "@/components/dashboard";
import { Faq } from "@/components/faq";
import { Flow } from "@/components/flow";
import { Hero } from "@/components/hero";
import { MazeJourney } from "@/components/maze-journey";
import { Payload } from "@/components/payload";
import { Pricing } from "@/components/pricing";
import { SiteFooter } from "@/components/site-footer";
import { SiteNav } from "@/components/site-nav";
import { Why } from "@/components/why";
import { LiveVisitorsProvider } from "@/lib/use-live-visitors";

/**
 * The page reads top to bottom as one argument, and every claim it makes is
 * followed by whatever backs it up rather than by another claim: here's the
 * app, here's the same comparison across three tools, here's the case in its
 * own voice, here's the two-step setup, here's the actual request that setup
 * sends, here's the price, here's what people ask before they sign up.
 *
 * It ends on the questions rather than a closing pitch. The nav carries the
 * button the whole way down, so the last screen doesn't have to ask again.
 *
 * The provider is the page's only stateful wrapper. Everything below it is
 * server-rendered apart from the islands that need the browser — the live
 * count, the hero word, the terminal, the dashboard's range switch, and the
 * maze ball that rides the margin from the hero down into the terminal.
 * <main> is relative so that overlay can span the sections it travels past.
 */
export default function Page() {
  return (
    <LiveVisitorsProvider>
      <SiteNav />
      <main className="relative">
        <MazeJourney />
        <Hero />
        <Dashboard />
        <Compare />
        <Why />
        <Flow />
        <Payload />
        <Pricing />
        <Faq />
      </main>
      <SiteFooter />
    </LiveVisitorsProvider>
  );
}
