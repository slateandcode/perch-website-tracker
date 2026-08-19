"use client";

import { useEffect, useRef, useState } from "react";
import { Eyebrow } from "@/components/ui/eyebrow";
import { cn } from "@/lib/cn";
import { DEMO_DOMAIN, TERMINAL_COMMANDS, TERMINAL_DOCK_LINE, TERMINAL_TEXT } from "@/lib/content";
import { useVisitorCount } from "@/lib/use-live-visitors";
import { DOCK_EVENT } from "@/lib/use-maze-journey";
import { useTypedTranscript } from "@/lib/use-typewriter";

/**
 * The one dark surface on the page, and the one you can talk to.
 *
 * It types its opening transcript when scrolled to, then hands you the prompt.
 * The input is a real <input> so mobile keyboards, IMEs and screen readers all
 * behave — it just has its own caret drawn after it, because a monospace field
 * makes the width exactly measurable in `ch`.
 */

type Tone = "default" | "muted" | "signal" | "command";
type Line = { text: string; tone: Tone };

const TONES: Record<Tone, string> = {
  default: "",
  muted: "text-hairline-strong",
  signal: "text-signal",
  command: "text-terminal-ink",
};

const PROMPT = "$ ";
const HINT = 'type a command — try "help"';

const HELP_LINES: readonly Line[] = [
  { text: "COMMANDS", tone: "muted" },
  { text: "", tone: "default" },
  ...TERMINAL_COMMANDS.map(
    (command): Line => ({
      text: `  ${command.name.padEnd(11)}${command.summary}`,
      tone: "default",
    }),
  ),
  { text: `  ${"live".padEnd(11)}visitors on the demo site right now`, tone: "default" },
  { text: `  ${"clear".padEnd(11)}wipe the screen`, tone: "default" },
];

/** Everything the prompt understands, for the "did you mean" line. */
const KNOWN = [...TERMINAL_COMMANDS.map((c) => c.name), "help", "live", "clear"];

export function Terminal() {
  const { ref, text, done } = useTypedTranscript<HTMLDivElement>(TERMINAL_TEXT);
  const visitors = useVisitorCount();

  const [lines, setLines] = useState<Line[]>([]);
  const [value, setValue] = useState("");
  const [history, setHistory] = useState<string[]>([]);
  const [historyAt, setHistoryAt] = useState<number | null>(null);

  const inputRef = useRef<HTMLInputElement>(null);
  const bodyRef = useRef<HTMLDivElement>(null);

  // The maze ball docking. The ball travels on its own clock and usually
  // arrives long before this card is read, so the event just latches — the
  // acknowledgment line is rendered rather than appended, gated on `done`
  // (never above unfinished output). The glow pulse is a moment, not a state,
  // so it waits for the first time the docked card is actually on screen —
  // firing it the instant the ball lands would spend it off-screen.
  const [docked, setDocked] = useState(false);
  useEffect(() => {
    const onDock = () => setDocked(true);
    window.addEventListener(DOCK_EVENT, onDock, { once: true });
    return () => window.removeEventListener(DOCK_EVENT, onDock);
  }, []);
  useEffect(() => {
    const el = ref.current;
    if (!docked || !done || !el || el.dataset.perchDocked) return;
    const observer = new IntersectionObserver(
      (entries) => {
        if (entries.some((entry) => entry.isIntersecting)) {
          el.dataset.perchDocked = "true";
          observer.disconnect();
        }
      },
      { threshold: 0.3 },
    );
    observer.observe(el);
    return () => observer.disconnect();
  }, [docked, done, ref]);

  // Follow the output down, whether it came from typing or from a command.
  useEffect(() => {
    const body = bodyRef.current;
    if (body) body.scrollTop = body.scrollHeight;
  }, [lines, text, docked]);

  const submit = (event: React.FormEvent) => {
    event.preventDefault();
    const raw = value.trim();
    setValue("");
    setHistoryAt(null);
    if (!raw) return;

    setHistory((past) => [...past, raw]);

    // "perch specs" and "specs" are the same thing, and case never matters.
    const name = raw.toLowerCase().replace(/^perch\s+/, "");

    if (name === "clear") {
      setLines([]);
      return;
    }

    // Stored without the prompt; the renderer adds it, so an echoed line and
    // the live one below it are the same green "$ ".
    const echoed: Line = { text: raw, tone: "command" };
    let output: Line[];

    if (name === "help" || name === "?") {
      output = [...HELP_LINES];
    } else if (name === "live") {
      output = [
        { text: `${visitors} visitors on ${DEMO_DOMAIN} right now.`, tone: "signal" },
        { text: "Counted without a cookie, a banner or a name.", tone: "muted" },
      ];
    } else {
      const match = TERMINAL_COMMANDS.find((command) => command.name === name);
      output = match
        ? match.lines.map((line) => ({ text: line, tone: "default" }))
        : [
            { text: `perch: unknown command "${raw}"`, tone: "muted" },
            { text: `try one of: ${KNOWN.join(", ")}`, tone: "muted" },
          ];
    }

    setLines((past) => [...past, echoed, ...output, { text: "", tone: "default" }]);
  };

  // Up and down walk back through what you've typed, as a shell does.
  const onKeyDown = (event: React.KeyboardEvent<HTMLInputElement>) => {
    if (event.key !== "ArrowUp" && event.key !== "ArrowDown") return;
    if (history.length === 0) return;
    event.preventDefault();

    const last = history.length - 1;
    const next =
      event.key === "ArrowUp"
        ? Math.max(0, historyAt === null ? last : historyAt - 1)
        : historyAt === null || historyAt >= last
          ? null
          : historyAt + 1;

    setHistoryAt(next);
    setValue(next === null ? "" : (history[next] ?? ""));
  };

  return (
    <div
      ref={ref}
      id="perch-terminal-card"
      onClick={() => inputRef.current?.focus()}
      className="overflow-hidden rounded-card border border-ink bg-ink"
    >
      <div className="flex items-center justify-between gap-4 border-b border-white/12 px-4 py-2.5">
        <Eyebrow size="md" className="text-hairline-strong">
          PERCH — TERMINAL
        </Eyebrow>
        <Eyebrow tone="signal" className="whitespace-nowrap">
          <span className="hidden sm:inline">INTERACTIVE · </span>TYPE help ↵
        </Eyebrow>
      </div>

      <div
        ref={bodyRef}
        className={cn(
          "px-5 pt-5 pb-6 font-mono text-[13px] leading-[1.75] text-terminal-ink sm:px-6 sm:pt-6 sm:pb-7",
          // Desktop: a fixed window that scrolls, so running a command never
          // resizes the box. Touch: no inner scroll region to trap a swipe —
          // the box just grows and the page keeps scrolling.
          "min-h-[320px] md:h-[380px] md:min-h-0 md:overflow-y-auto",
        )}
      >
        <div className="whitespace-pre-wrap">{text}</div>

        {docked && done && (
          <>
            <div className="whitespace-pre-wrap text-signal">{TERMINAL_DOCK_LINE}</div>
            <div className="whitespace-pre-wrap"> </div>
          </>
        )}

        {lines.map((line, index) => (
          <div key={index} className={cn("whitespace-pre-wrap", TONES[line.tone])}>
            {line.tone === "command" && <span className="text-signal">{PROMPT}</span>}
            {line.text || " "}
          </div>
        ))}

        {done && (
          <form onSubmit={submit} className="flex">
            {/* whitespace-pre, or the trailing space collapses and the caret
                ends up welded to the dollar sign. */}
            <span className="shrink-0 whitespace-pre text-signal">{PROMPT}</span>
            <label className="sr-only" htmlFor="perch-terminal-input">
              Perch terminal command
            </label>
            {/* The field fills the line so the whole row is a click target;
                the caret rides on top of it, placed in `ch` because a
                monospace column is exactly one character wide. */}
            <span className="relative min-w-0 flex-1">
              <input
                id="perch-terminal-input"
                ref={inputRef}
                value={value}
                onChange={(event) => setValue(event.target.value)}
                onKeyDown={onKeyDown}
                spellCheck={false}
                autoComplete="off"
                autoCapitalize="off"
                autoCorrect="off"
                className="caret-none w-full border-0 bg-transparent p-0 font-mono text-[13px] leading-[1.75] text-terminal-ink outline-none"
              />
              <span
                aria-hidden="true"
                className="pointer-events-none absolute inset-y-[4px] w-2 bg-signal animate-perch-caret"
                style={{ left: `min(${value.length}ch, calc(100% - 0.5rem))` }}
              />
              {value.length === 0 && lines.length === 0 && (
                <span
                  aria-hidden="true"
                  className="pointer-events-none absolute top-0 left-[2.5ch] text-hairline-strong select-none"
                >
                  {HINT}
                </span>
              )}
            </span>
          </form>
        )}
      </div>
    </div>
  );
}
