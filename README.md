# Perch — landing page

Implementation of `Perch Landing.dc.html` from the [Perch design project](https://claude.ai/design/p/e3ca7702-1700-4a1f-be0f-0cf3d55b27fb).

Next.js App Router, TypeScript, Tailwind v4. The stack follows the design
project's own `tailwind.config.js`, whose content globs target
`./app/**/*.tsx` and `./components/**/*.tsx`.

```bash
npm install
npm run dev      # http://localhost:3000
npm run build
npm run typecheck
```

## Layout

```
app/
  globals.css      design tokens (@theme), base styles, reveal rules
  layout.tsx       the three fonts, wired to the token layer via next/font
  page.tsx         section composition
components/
  ui/              button, badge, eyebrow, live dot, live count, container,
                   section intro
  dashboard/       the signature module: stat tiles, chart, top pages, map,
                   sources — plus the range switch that drives them
  hero, why, terminal, compare, flow, payload, cut, pricing, faq,
  site-nav, site-footer
lib/
  content.ts       every string and figure on the page
  dot-map.ts       the ASCII world map and its derived dots
  motion.ts        motion tokens + the reduced-motion check
  use-*.ts         live counter, typewriters, scroll reveal
```

The sections run: hero, the app itself, the terminal making the case for it,
the three-way comparison, the two-step setup, the request that setup sends,
what we refused to build, pricing, the questions people ask. None of them
carries a numbered running header — each opens with its own headline, or with
nothing at all where the module speaks for itself.

It ends on the questions. There is no closing pitch panel: the nav carries the
button the whole way down, so the last screen doesn't have to ask again.

Every claim is followed by whatever backs it up rather than by another claim:
"anonymous" is answered by printing the payload, "one screen" by the cut list,
"three minutes" by the line itself.

Everything sits on one 1200px measure and one vertical rhythm: `pb-24
lg:pb-32` between sections, `mb-12 lg:mb-16` under a section headline.

The page is statically prerendered. The client islands are the live count,
the hero's cycling word, the terminal, and the dashboard — everything else
ships as server-rendered markup.

## Design tokens

`app/globals.css` is the single source of truth, ported 1:1 from the design
project's `tailwind.config.js`. Two notes on naming:

- Radii are named for their role (`rounded-chip` 4px, `rounded-control` 5px,
  `rounded-card` 6px) rather than `sm`/`DEFAULT`/`md`, so they don't shadow
  Tailwind's own scale. The design system documents them as chips/controls/cards.
- Three values used by the design but absent from the seven-token palette are
  named rather than inlined: `wash` (#ECEEF0, ghost-button hover and bar
  tracks), `hairline-strong` (#8B9198, a card's hover border and muted text on
  the terminal), and `terminal-ink` (#E8EAED). The landmass grey (#CBD0D5) is
  the one value left local, in `components/dashboard/dot-map.tsx`, because
  nothing else uses it.

## Behaviour

Timings live in `lib/motion.ts`: live count every 2.4s, hero word 75ms/char
typing and 40ms deleting with a 2.2s hold, terminal 13ms/char and 70ms after
a newline, reveals 500ms.

`prefers-reduced-motion` stops the typewriters, the reveals and every CSS
animation. The visitor count keeps updating — an instrument that has stopped
reading is broken, not calm.

Both typewriters and the scroll reveal are additive: the server renders the
finished state, and the hooks only wind an element back if it is still below
the fold on mount. Nothing is hidden without JavaScript, and a 4s backstop
reveals anything an observer misses.

### What responds

- **The dashboard** switches range for real. 24H/7D/30D re-key the whole
  board except the map, which is always "right now"; the chart line redraws
  itself using `pathLength="1"` so the draw-on takes the same 720ms whatever
  the series length. Dragging across the plot gives a crosshair and a readout,
  and "Share report" copies a link and says so.
- **The terminal** hands over its prompt once the opening transcript finishes.
  It knows the commands in `TERMINAL_COMMANDS` plus `help`, `live` (which
  reads the shared visitor count) and `clear`, accepts a `perch ` prefix, is
  case-insensitive, and walks its history on the arrow keys. The field is a
  real `<input>` for mobile keyboards and screen readers, with its own caret
  drawn over it in `ch` units. It has a fixed height on desktop so running a
  command never resizes the box, and no inner scroll region on touch, where
  one would trap a swipe.

## Notes on the port

The design file covers the hero, dashboard, why and a closing CTA. The
comparison table, the setup flow, the payload, the cut list, pricing and the
questions are extensions built on the same tokens; where the two disagree, the
tokens win. The design's CTA panel is gone — see the last note below.

- **Responsive.** The design specifies desktop only, and it is reproduced at
  `lg` and above (1200px measure, 40px margins, 12-column dashboard).
  Narrower viewports are an extrapolation: columns stack, the dashboard's
  left-edge dividers become top rules, the flow rail turns vertical, and nav
  links collapse. The comparison table is the one thing that scrolls
  sideways, deliberately — see below.
- **Hero.** One centred column on an 880px measure, so the headline steps
  64 → 54 → 40px. Its explicit `<br>` is kept, so it still sets as two lines
  plus the bracket.
- **The comparison table** stays a table at every width. Reflowing it into
  stacked blocks fits a phone but stops being a comparison — you read three
  lists and hold them in your head. So the columns keep a width they can set
  type in (`min-w`, never a shrink), the board scrolls under the thumb, and
  the question column is `sticky left-0` with its hairline drawn as an
  `after:` pseudo-element, since a collapsed table border doesn't travel with
  a sticky cell. The pair of visible columns is narrower than a phone on
  purpose: the third has to break the right edge, or a board that scrolls
  looks like a board that ended. The widths let all four fit unscrolled by
  ~740px, which is where the "SCROLL FOR PERCH" hint stops rendering. The
  scroll region carries `tabIndex`, or those columns are thumb-only.
- **The questions are an accordion**, closed by default and open one at a
  time — six answers set open at once is a wall the page gets scrolled past
  rather than read. It's native `<details>` sharing one `name`, so the
  exclusive behaviour costs no client island and works before hydration;
  browsers too old for it just open rows independently. This is the one
  section whose heading sits beside its content instead of above it: a row is
  a question and a toggle, and run the full 1200px the two ends stop belonging
  to each other.
- **How it works is two steps, not three.** One line in, one number out — the
  claim is two things, so a third card was padding. What that card carried,
  the ping, is now its own section where the whole request is printed rather
  than summarised, and the byte count is measured off the same data that
  renders the body so the figure can't drift.
- **Pricing cards** are a stack of hairline-divided blocks on one shared
  rhythm, so the three read across as a comparison rather than three pitches.
  The price sits in a fixed line box, or the word-priced plan pushes every
  block below it out of line with the two figure-priced ones.
- **Colour.** Green stays reserved for live/positive and red for costs and
  drops, which is what lets them stay legible when used this often: the chart
  wash, the Perch column, the popular plan, and the three GA cells that are
  actually a price you pay.
- **Footer link.** The design's "DESIGN SYSTEM" link points at the sibling
  design-system document, which is not part of this site. The footer lists the
  page's own sections instead.
- **Dropped.** The `liveUpdates` prop and the `data-screen-label` attributes
  were design-tool affordances, not product behaviour. So are the numbered
  section headers ("01 · THE PRODUCT") — sections carry real headlines now.
  (The 01/02 plates in the setup flow are step numbers inside a section, which
  is a different thing: they're counting the steps, not the sections.) The
  spec sheet is gone because the comparison table already states all five of
  its figures; `perch specs` in the terminal still prints them. The prose
  above the terminal is gone for the same reason — the transcript makes that
  argument in its own voice, and saying it twice weakened both. The hero's
  scrolling ticker of claims went next: every line of it is now made somewhere
  the page can also show the receipt — the payload section, the cut list, the
  table — which beats a marquee of assertions under the headline. The design's
  closing CTA panel went last, `components/cta.tsx` with it: it restated the
  hero's button, the free tier's terms and the three-minute setup, each of
  which the page already says where it belongs, and the nav's "Start free"
  follows the reader down regardless.
