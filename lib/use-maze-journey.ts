"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import {
  JOURNEY_MAX_MS,
  JOURNEY_MIN_MS,
  JOURNEY_SAMPLE_STEP,
  JOURNEY_SPEED,
  JOURNEY_START_DELAY_MS,
  prefersReducedMotion,
} from "./motion";

/**
 * The maze ball's whole journey, self-driven.
 *
 * Everything lives in main-relative document space: the maze route is sampled
 * out of the hero's SVG, the margin track is built at measure time from where
 * the maze exit and the terminal actually are, and a rAF loop eases one arc
 * length from the maze entrance to the terminal's edge. Time-based, not
 * scroll-based — the ball sets off shortly after the hero settles, solves the
 * maze, rides the margin down and parks on the terminal, leaving its green
 * trail behind for whoever scrolls past later. Ease-in-out over the whole
 * run: it leaves gently and it lands gently.
 *
 * Duration comes from path length at JOURNEY_SPEED, clamped — a long mobile
 * page doesn't turn the trip into a crawl. On resize the geometry rebuilds
 * and the ball re-parks wherever its progress now falls; after arrival a
 * single frame re-parks it at the new dock point.
 *
 * Runs everywhere except under reduced motion, where `geometry` stays null,
 * the island renders nothing and CSS shows the route pre-solved instead.
 * Arrival dispatches "perch:ball-docked" once; the terminal owns what the
 * arrival looks like, so it can wait until it's actually being read.
 */

export const DOCK_EVENT = "perch:ball-docked";

type Point = { x: number; y: number };
type Geometry = { w: number; h: number; trackD: string };

type World = {
  route: SVGPathElement;
  main: HTMLElement;
  terminal: HTMLElement;
  mazePoints: Point[];
  trackPoints: Point[];
  L1: number;
  L2: number;
  startedAt: number | null;
  docked: boolean;
};

function samplePath(path: SVGPathElement, offsetX: number, offsetY: number): Point[] {
  const length = path.getTotalLength();
  const points: Point[] = [];
  for (let s = 0; s < length; s += JOURNEY_SAMPLE_STEP) {
    const p = path.getPointAtLength(s);
    points.push({ x: p.x + offsetX, y: p.y + offsetY });
  }
  const end = path.getPointAtLength(length);
  points.push({ x: end.x + offsetX, y: end.y + offsetY });
  return points;
}

function lookup(points: Point[], s: number): Point | null {
  const idx = s / JOURNEY_SAMPLE_STEP;
  const i = Math.floor(idx);
  const a = points[Math.min(i, points.length - 1)];
  const b = points[Math.min(i + 1, points.length - 1)];
  if (!a || !b) return null;
  const t = idx - i;
  return { x: a.x + (b.x - a.x) * t, y: a.y + (b.y - a.y) * t };
}

function easeInOutCubic(t: number): number {
  return t < 0.5 ? 4 * t * t * t : 1 - (-2 * t + 2) ** 3 / 2;
}

export function useMazeJourney() {
  const [geometry, setGeometry] = useState<Geometry | null>(null);
  const ballRef = useRef<HTMLDivElement | null>(null);
  const trackProgressRef = useRef<SVGPathElement | null>(null);
  const worldRef = useRef<World | null>(null);
  const rafRef = useRef(0);

  /** Advances the ball; returns whether the run is still going. */
  const frame = useCallback((now: number): boolean => {
    const world = worldRef.current;
    const ball = ballRef.current;
    const track = trackProgressRef.current;
    if (!world || !ball || !track || world.trackPoints.length === 0) return false;

    const { L1, L2 } = world;
    const total = L1 + L2;
    if (world.startedAt === null) world.startedAt = now;

    const duration = Math.min(
      JOURNEY_MAX_MS,
      Math.max(JOURNEY_MIN_MS, (total / JOURNEY_SPEED) * 1000),
    );
    const elapsed = now - world.startedAt - JOURNEY_START_DELAY_MS;
    const p = easeInOutCubic(Math.min(1, Math.max(0, elapsed / duration)));
    const s = p * total;

    const point = s <= L1 ? lookup(world.mazePoints, s) : lookup(world.trackPoints, s - L1);
    if (!point) return false;

    ball.style.transform = `translate3d(${point.x - 6}px, ${point.y - 6}px, 0)`;
    world.route.style.strokeDashoffset = String(1 - Math.min(1, s / L1));
    track.style.strokeDashoffset = String(1 - Math.max(0, Math.min(1, (s - L1) / L2)));

    if (p >= 1) {
      if (!world.docked) {
        world.docked = true;
        window.dispatchEvent(new CustomEvent(DOCK_EVENT));
      }
      return false; // parked — a resize re-measure schedules one re-parking frame
    }
    return true;
  }, []);

  const scheduleFrame = useCallback(() => {
    if (rafRef.current) return;
    function loop(now: number) {
      rafRef.current = 0;
      if (frame(now)) rafRef.current = requestAnimationFrame(loop);
    }
    rafRef.current = requestAnimationFrame(loop);
  }, [frame]);

  const measure = useCallback(() => {
    const world = worldRef.current;
    if (!world) return;
    const svg = world.route.ownerSVGElement;
    if (!svg) return;

    const scrollX = window.scrollX;
    const scrollY = window.scrollY;
    const mainRect = world.main.getBoundingClientRect();
    const mainLeft = mainRect.left + scrollX;
    const mainTop = mainRect.top + scrollY;

    // The maze SVG renders at 1:1 with its viewBox, so its samples only need
    // translating into main-relative space.
    const svgRect = svg.getBoundingClientRect();
    world.L1 = world.route.getTotalLength();
    world.mazePoints = samplePath(
      world.route,
      svgRect.left + scrollX - mainLeft,
      svgRect.top + scrollY - mainTop,
    );

    const exit = world.mazePoints[world.mazePoints.length - 1];
    if (!exit) return;

    const termRect = world.terminal.getBoundingClientRect();
    const dock = {
      x: termRect.left + scrollX - mainLeft,
      y: termRect.top + scrollY - mainTop + 28,
    };
    // Centre of the container's gutter — px-10 from lg up, px-6 below.
    const gutter = window.matchMedia("(min-width: 1024px)").matches ? 20 : 12;
    const trackX = Math.max(0, (mainRect.width - 1200) / 2) + gutter;

    // S-bend out of the maze into the margin, straight run, then a rounded
    // corner that arrives horizontally at the terminal's left edge.
    const trackD = [
      `M ${exit.x} ${exit.y}`,
      `C ${exit.x} ${exit.y + 70}, ${trackX} ${exit.y + 70}, ${trackX} ${exit.y + 140}`,
      `L ${trackX} ${dock.y - 80}`,
      `Q ${trackX} ${dock.y}, ${dock.x} ${dock.y}`,
    ].join(" ");

    setGeometry({ w: Math.round(mainRect.width), h: Math.round(mainRect.height), trackD });
    scheduleFrame();
  }, [scheduleFrame]);

  // Discovery and lifecycle. Never runs under reduced motion — the CSS
  // fallback shows the route pre-solved instead.
  useEffect(() => {
    if (prefersReducedMotion()) return;
    const route = document.getElementById("perch-maze-route");
    const terminal = document.getElementById("perch-terminal-card");
    const main = document.querySelector("main");
    if (!(route instanceof SVGPathElement) || !terminal || !main) return;

    let active = true;
    worldRef.current = {
      route,
      main,
      terminal,
      mazePoints: [],
      trackPoints: [],
      L1: 0,
      L2: 0,
      startedAt: null,
      docked: false,
    };

    let debounce: ReturnType<typeof setTimeout> | undefined;
    const onResize = () => {
      clearTimeout(debounce);
      debounce = setTimeout(measure, 150);
    };

    measure();
    document.fonts.ready.then(() => {
      if (active) measure();
    });
    window.addEventListener("resize", onResize);
    const observer = new ResizeObserver(onResize);
    observer.observe(main);

    return () => {
      active = false;
      window.removeEventListener("resize", onResize);
      observer.disconnect();
      cancelAnimationFrame(rafRef.current);
      rafRef.current = 0;
      clearTimeout(debounce);
      worldRef.current = null;
      setGeometry(null);
    };
  }, [measure]);

  // The track can only be sampled once it exists in the DOM — detached-path
  // measurement isn't reliable everywhere. Its `d` is already main-relative,
  // so no offset.
  useEffect(() => {
    const world = worldRef.current;
    const track = trackProgressRef.current;
    if (!geometry || !world || !track) return;
    world.L2 = track.getTotalLength();
    world.trackPoints = samplePath(track, 0, 0);
    scheduleFrame();
  }, [geometry, scheduleFrame]);

  return { geometry, ballRef, trackProgressRef };
}
