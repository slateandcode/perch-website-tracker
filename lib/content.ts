/**
 * Every string and number the landing page reads.
 *
 * The dashboard figures are the demo fixture from the design — a plausible
 * window for acme.com, in three ranges. Only the live visitor count moves (see
 * lib/use-live-visitors.tsx); everything here is static.
 */

export const NAV_LINKS = [
  { label: "DASHBOARD", href: "#dashboard" },
  { label: "COMPARE", href: "#compare" },
  { label: "HOW", href: "#how" },
  { label: "PRICING", href: "#pricing" },
  { label: "FAQ", href: "#faq" },
] as const;

/** Cycled through by the hero headline typewriter. */
export const HERO_WORDS = ["the maze", "cookies", "400 menus", "the manual"] as const;

export const DEMO_DOMAIN = "acme.com";

export type Delta = { value: string; direction: "up" | "down" };

export type Stat = {
  label: string;
  value: string;
  delta: Delta;
};

export type PageRow = { path: string; views: string; share: number };
export type SourceRow = { name: string; visitors: string };

/**
 * One plotted line, in value space. The chart component owns the geometry, so
 * a range only has to describe what it measured.
 */
export type Series = {
  peak: string;
  values: readonly number[];
  /** One readout label per value — what the hover crosshair announces. */
  labels: readonly string[];
  /** Which value indices carry an x-axis tick. */
  ticks: readonly { at: number; label: string }[];
  /** Horizontal grid lines, in value space. */
  grid: readonly number[];
  /** Top of the y-axis. Sits above the peak so the line never touches the roof. */
  max: number;
};

export type RangeKey = "24H" | "7D" | "30D";

export const RANGES = ["24H", "7D", "30D"] as const;

const HOUR_LABELS = Array.from({ length: 24 }, (_, i) => `${String(i).padStart(2, "0")}:00`);

const DAY_NAMES = ["MON", "TUE", "WED", "THU", "FRI", "SAT", "SUN"] as const;
const QUARTERS = ["00:00", "06:00", "12:00", "18:00"] as const;
const WEEK_LABELS = Array.from(
  { length: 28 },
  (_, i) => `${DAY_NAMES[Math.floor(i / 4)]} ${QUARTERS[i % 4]}`,
);

const MONTH_LABELS = Array.from({ length: 30 }, (_, i) => `JUL ${i + 1}`);

export type RangeData = {
  stats: readonly Stat[];
  chart: Series;
  pages: readonly PageRow[];
  sources: readonly SourceRow[];
};

export const DASHBOARD: Record<RangeKey, RangeData> = {
  "24H": {
    stats: [
      { label: "VISITORS 24H", value: "4,182", delta: { value: "12.4%", direction: "up" } },
      { label: "PAGEVIEWS", value: "11,047", delta: { value: "3.2%", direction: "up" } },
      { label: "AVG VISIT", value: "2m 14s", delta: { value: "4.0%", direction: "down" } },
    ],
    chart: {
      peak: "PEAK 412 · 14:00",
      values: [
        61, 48, 41, 38, 44, 57, 82, 121, 168, 214, 256, 289, 268, 331, 412, 388, 351, 322, 297,
        268, 241, 205, 158, 118,
      ],
      labels: HOUR_LABELS,
      ticks: [
        { at: 0, label: "00" },
        { at: 6, label: "06" },
        { at: 12, label: "12" },
        { at: 18, label: "18" },
      ],
      grid: [400, 300, 200, 100],
      max: 450,
    },
    pages: [
      { path: "/pricing", views: "1,921", share: 100 },
      { path: "/", views: "1,204", share: 63 },
      { path: "/blog/why-privacy", views: "812", share: 42 },
      { path: "/docs", views: "604", share: 31 },
      { path: "/changelog", views: "233", share: 12 },
    ],
    sources: [
      { name: "Google", visitors: "1,982" },
      { name: "Direct", visitors: "1,204" },
      { name: "x.com", visitors: "412" },
      { name: "github.com", visitors: "366" },
      { name: "Newsletter", visitors: "148" },
    ],
  },

  "7D": {
    stats: [
      { label: "VISITORS 7D", value: "19,204", delta: { value: "8.1%", direction: "up" } },
      { label: "PAGEVIEWS", value: "52,880", delta: { value: "6.4%", direction: "up" } },
      { label: "AVG VISIT", value: "2m 26s", delta: { value: "2.2%", direction: "up" } },
    ],
    chart: {
      peak: "PEAK 1,520 · THU 12:00",
      values: [
        420, 980, 1240, 690, 460, 1010, 1300, 720, 480, 1120, 1410, 780, 520, 1230, 1520, 810,
        470, 1080, 1330, 700, 300, 640, 810, 480, 330, 700, 900, 560,
      ],
      labels: WEEK_LABELS,
      ticks: DAY_NAMES.map((label, i) => ({ at: i * 4, label })),
      grid: [1500, 1000, 500],
      max: 1650,
    },
    pages: [
      { path: "/pricing", views: "9,240", share: 100 },
      { path: "/", views: "6,118", share: 66 },
      { path: "/blog/why-privacy", views: "4,402", share: 48 },
      { path: "/docs", views: "3,015", share: 33 },
      { path: "/changelog", views: "1,088", share: 12 },
    ],
    sources: [
      { name: "Google", visitors: "9,140" },
      { name: "Direct", visitors: "5,880" },
      { name: "x.com", visitors: "2,014" },
      { name: "github.com", visitors: "1,472" },
      { name: "Newsletter", visitors: "698" },
    ],
  },

  "30D": {
    stats: [
      { label: "VISITORS 30D", value: "78,940", delta: { value: "19.7%", direction: "up" } },
      { label: "PAGEVIEWS", value: "214,760", delta: { value: "14.9%", direction: "up" } },
      { label: "AVG VISIT", value: "2m 19s", delta: { value: "1.4%", direction: "down" } },
    ],
    chart: {
      peak: "PEAK 5,120 · JUL 25",
      values: [
        2980, 3120, 3040, 3410, 3260, 2210, 2450, 3380, 3520, 3610, 3740, 3580, 2380, 2620, 3690,
        3820, 3910, 4180, 4020, 2740, 2980, 4120, 4310, 4460, 5120, 4680, 3010, 3240, 4390, 4520,
      ],
      labels: MONTH_LABELS,
      ticks: [
        { at: 0, label: "01" },
        { at: 7, label: "08" },
        { at: 14, label: "15" },
        { at: 21, label: "22" },
        { at: 28, label: "29" },
      ],
      grid: [5000, 3000, 1000],
      max: 5600,
    },
    pages: [
      { path: "/pricing", views: "38,410", share: 100 },
      { path: "/", views: "26,904", share: 70 },
      { path: "/blog/why-privacy", views: "21,336", share: 56 },
      { path: "/docs", views: "12,880", share: 34 },
      { path: "/changelog", views: "4,512", share: 12 },
    ],
    sources: [
      { name: "Google", visitors: "37,220" },
      { name: "Direct", visitors: "23,110" },
      { name: "x.com", visitors: "8,940" },
      { name: "github.com", visitors: "5,610" },
      { name: "Newsletter", visitors: "4,060" },
    ],
  },
};

/** The map is always "right now", whatever range the rest of the board shows. */
export const LIVE_CITIES_LABEL = "8 CITIES RIGHT NOW";

/* ---------------------------------------------------------------------------
   Why Perch — the terminal
   --------------------------------------------------------------------------- */

/**
 * Typed out once the terminal scrolls into view, before the prompt goes live.
 *
 * Hard-wrapped at roughly 70 characters — a readable measure that still looks
 * like terminal output rather than a paragraph that happens to be monospaced.
 */
export const TERMINAL_TEXT = `$ perch why

Google Analytics is overkill for most sites. It answers ten thousand
questions you never asked, from behind a banner your visitors resent.

Perch answers the four you actually have, on one screen: who is here
now, where they came from, what they read, and how long they stayed.

No cookies. No banner. No 400 menus. Nothing to configure.
`;

/**
 * Printed once when the maze ball docks into the terminal — the journey's
 * punchline, in the terminal's own voice.
 */
export const TERMINAL_DOCK_LINE = "visitor arrived — took the direct route.";

export type TerminalCommand = {
  name: string;
  summary: string;
  lines: readonly string[];
};

/**
 * What the prompt knows. `help`, `live` and `clear` are handled by the
 * component because they read state the content layer can't see.
 */
export const TERMINAL_COMMANDS: readonly TerminalCommand[] = [
  {
    name: "why",
    summary: "why Perch exists",
    lines: [
      "Google Analytics answers ten thousand questions",
      "you never asked, behind a banner your visitors",
      "resent.",
      "",
      "Perch answers the four you actually have.",
    ],
  },
  {
    name: "specs",
    summary: "the numbers, plainly",
    lines: [
      "script size     0.9 KB",
      "cookies set     0",
      "setup time      3 min",
      "data delay      0 s",
      "data owner      you",
    ],
  },
  {
    name: "install",
    summary: "the one line you paste",
    lines: [
      "Paste this once, before </head>:",
      "",
      '  <script defer src="https://perch.sh/p.js"',
      '          data-site="acme.com"></script>',
      "",
      "That is the entire integration.",
    ],
  },
  {
    name: "cities",
    summary: "where the live visitors are",
    lines: [
      "LIVE NOW — 8 cities",
      "",
      "  Lisbon 24     Berlin 19     Toronto 17",
      "  Austin 16     Nairobi 14    Bengaluru 13",
      "  Sydney 11     Sao Paulo 9",
    ],
  },
  {
    name: "pricing",
    summary: "the three plans",
    lines: [
      "NEST     $0        1 site  · 10k views / mo",
      "FLIGHT   $12/mo    10 sites · 250k views / mo",
      "AVIARY   custom    unlimited · SSO · SLA",
      "",
      "Most people land on FLIGHT.",
    ],
  },
  {
    name: "whoami",
    summary: "what we know about you",
    lines: [
      "Nobody we can name — and that is the point.",
      "No cookie, no fingerprint, no profile that",
      "outlives the request.",
    ],
  },
  {
    name: "cookies",
    summary: "how many we set",
    lines: ["0. That is the whole answer."],
  },
];

/* ---------------------------------------------------------------------------
   Comparison table
   --------------------------------------------------------------------------- */

export type CompareCell = { text: string; tone?: "warning" | "signal" };

export type CompareRow = {
  label: string;
  cells: readonly [CompareCell, CompareCell, CompareCell];
};

export const COMPARE_COLUMNS = ["GOOGLE ANALYTICS 4", "OTHER LIGHT ANALYTICS", "PERCH"] as const;

export const COMPARE_ROWS: readonly CompareRow[] = [
  {
    label: "Screens to learn",
    cells: [{ text: "200+ reports" }, { text: "Three to six" }, { text: "One", tone: "signal" }],
  },
  {
    label: "Cookie banner",
    cells: [
      { text: "Required", tone: "warning" },
      { text: "Usually not" },
      { text: "Never", tone: "signal" },
    ],
  },
  {
    label: "Script size",
    cells: [{ text: "≈ 45 KB" }, { text: "1–4 KB" }, { text: "0.9 KB", tone: "signal" }],
  },
  {
    label: "Time to first number",
    cells: [
      { text: "24–48 hours", tone: "warning" },
      { text: "1–5 minutes" },
      { text: "0 seconds", tone: "signal" },
    ],
  },
  {
    label: "Live visitors",
    cells: [
      { text: "Buried in Realtime" },
      { text: "A separate tab" },
      { text: "The first number you see", tone: "signal" },
    ],
  },
  {
    label: "Who owns the data",
    cells: [
      { text: "Google", tone: "warning" },
      { text: "Your vendor" },
      { text: "You", tone: "signal" },
    ],
  },
  {
    label: "Setup",
    cells: [
      { text: "Tag Manager, containers, triggers" },
      { text: "One snippet" },
      { text: "One line, three minutes", tone: "signal" },
    ],
  },
  {
    label: "Export everything",
    cells: [
      { text: "Needs a warehouse" },
      { text: "Paid add-on" },
      { text: "CSV or API, included", tone: "signal" },
    ],
  },
];

export const COMPARE_FOOTNOTE =
  "Every row in the last column is something we cut on purpose, not something we haven't built yet.";

/* ---------------------------------------------------------------------------
   How it works
   --------------------------------------------------------------------------- */

/**
 * Two steps, because there are two things: a line you paste and a number you
 * read. What used to sit between them — the ping itself — has its own section
 * below, where it can be shown in full rather than summarised in a card.
 */
export type FlowStep = {
  key: "script" | "screen";
  step: string;
  eyebrow: string;
  title: string;
  body: string;
  /** Mono facts under the visual — the terms of that half of the deal. */
  meta: readonly string[];
};

/** A pair, not a list — the section's whole point is that there are two. */
export const FLOW_STEPS: readonly [FlowStep, FlowStep] = [
  {
    key: "script",
    step: "01",
    eyebrow: "ON YOUR SITE",
    title: "Paste one line.",
    body: "One script tag before the closing head tag, on every page or in your layout file once. No tag manager, no container, no trigger to configure, no consent gate standing between a visitor and your page.",
    meta: ["0.9 KB", "LOADS AFTER PAINT", "0 COOKIES SET"],
  },
  {
    key: "screen",
    step: "02",
    eyebrow: "ON YOUR SCREEN",
    title: "Read one number.",
    body: "The first visitor lands and the count moves — not tomorrow morning, not after a processing window. It is the same screen everyone on your team already knows how to read, because there is only the one.",
    meta: ["0 s DELAY", "NO SAMPLING", "NOTHING TO SET UP"],
  },
];

/* ---------------------------------------------------------------------------
   The payload — what a pageview actually sends
   --------------------------------------------------------------------------- */

export type PayloadField = { key: string; value: string; name: string; note: string };

/** The whole request body, field by field. The byte count is derived from this. */
export const PAYLOAD_FIELDS: readonly PayloadField[] = [
  {
    key: "d",
    value: DEMO_DOMAIN,
    name: "Domain",
    note: "Which of your sites. Read straight off the data-site attribute you pasted.",
  },
  {
    key: "p",
    value: "/pricing",
    name: "Path",
    note: "Which page. Path only — query strings and hashes are cut at the edge, before anything is written.",
  },
  {
    key: "r",
    value: "google.com",
    name: "Referrer",
    note: "Where they came from, to the host. Never the full URL, so a private link stays private.",
  },
  {
    key: "c",
    value: "PT",
    name: "Country",
    note: "Resolved from the IP address in memory. The address itself is never written to disk.",
  },
];

export const PAYLOAD_ENDPOINT = "POST https://in.perch.sh/e";

/** What the request deliberately has no field for. */
export const PAYLOAD_OMITTED = [
  "COOKIE",
  "IP ADDRESS",
  "FINGERPRINT",
  "USER ID",
  "CROSS-SITE PROFILE",
] as const;

export const PAYLOAD_FOOTNOTE =
  "No response body, no redirect, no second request. If the ping fails, your page never hears about it.";

/* ---------------------------------------------------------------------------
   Questions
   --------------------------------------------------------------------------- */

export type FaqItem = { question: string; answer: string };

export const FAQ_ITEMS: readonly FaqItem[] = [
  {
    question: "How do you count a visitor with no cookie?",
    answer:
      "A hash of the IP, the user agent and a salt unique to your site, rotated every midnight UTC and held in memory only. It is enough to tell one session from two, and worthless the next day — which is the point.",
  },
  {
    question: "Will ad blockers eat my numbers?",
    answer:
      "A few lists block anything filed under analytics, so expect to lose a small slice — smaller than the slice you lose to a consent banner. Serve the script from your own domain and most of it comes back.",
  },
  {
    question: "Can I run it next to Google Analytics?",
    answer:
      "Yes, and most people do for a fortnight. The two scripts know nothing about each other. Your numbers will not match GA's exactly, because GA is counting after a banner and we are counting before one.",
  },
  {
    question: "Do I still need a cookie banner?",
    answer:
      "Not for Perch — there is no cookie, no local storage and nothing that outlives the request, so there is nothing to ask permission for. Your other scripts are their own question, and we are not your lawyers.",
  },
  {
    question: "Where does the data actually live?",
    answer:
      "Frankfurt or Virginia, picked at signup and never moved without telling you first. Aviary can run in a region you name, or on your own hardware.",
  },
  {
    question: "What happens when I leave?",
    answer:
      "Take everything as CSV or through the API, then delete the account and it is gone the same day. There is no export tier, no retention hostage and no exit call to book.",
  },
];

/* ---------------------------------------------------------------------------
   Pricing
   --------------------------------------------------------------------------- */

/**
 * The three limits every plan states, in the same order, so the rows line up
 * across the cards and the tiers can be read as one comparison rather than
 * three sales pitches.
 */
export type PlanLimit = { label: string; value: string };

export type Plan = {
  name: string;
  tagline: string;
  price: string;
  /** The terms under the figure — what you actually get for it. */
  priceCaption: string;
  /** Second line of fine print, where the billing has a wrinkle worth stating. */
  note?: string;
  limits: readonly PlanLimit[];
  /** What this tier adds beyond the numbers. */
  features: readonly string[];
  cta: string;
  popular?: boolean;
};

export const PLANS: readonly Plan[] = [
  {
    name: "NEST",
    tagline: "For the one site you keep checking.",
    price: "$0",
    priceCaption: "free forever",
    note: "No card, no trial clock.",
    limits: [
      { label: "SITES", value: "1" },
      { label: "PAGEVIEWS", value: "10k a month" },
      { label: "HISTORY", value: "30 days" },
    ],
    features: ["Every screen, nothing locked", "No cookie banner, ever", "Email support"],
    cta: "Start counting — free",
  },
  {
    name: "FLIGHT",
    tagline: "For the site that pays the bills.",
    price: "$12",
    priceCaption: "per month, billed yearly",
    note: "$15 if you'd rather go month to month.",
    limits: [
      { label: "SITES", value: "10" },
      { label: "PAGEVIEWS", value: "250k a month" },
      { label: "HISTORY", value: "2 years" },
    ],
    features: [
      "Public and password-shared reports",
      "Weekly digest to your inbox",
      "CSV export and the full API",
    ],
    cta: "Start a 14-day trial",
    popular: true,
  },
  {
    name: "AVIARY",
    tagline: "For agencies, platforms and anyone with a legal team.",
    price: "Custom",
    priceCaption: "talk to a person",
    note: "Starts around 2M pageviews a month.",
    limits: [
      { label: "SITES", value: "Unlimited" },
      { label: "PAGEVIEWS", value: "2M+ a month" },
      { label: "HISTORY", value: "Unlimited" },
    ],
    features: [
      "EU or US region, or self-host",
      "SSO and an audit log",
      "99.9% uptime, in writing",
      "A person to email, not a form",
    ],
    cta: "Talk to us",
  },
];

export const PRICING_FOOTNOTE =
  "Every plan counts the same way, keeps the same screen and sets the same number of cookies. The tiers only change how much traffic you can throw at it.";
