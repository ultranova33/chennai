"use client";

import { useSyncExternalStore } from "react";

/**
 * Festive seasons. Each theme switches on 7 days before the festival starts,
 * stays through the festival and switches off 2 days after it ends.
 *
 * Overlaps (Christmas → New Year → Pongal sit inside the Margazhi season):
 *   1. a festival that has started (or is in its 2-day afterglow) wins
 *   2. otherwise the festival that starts soonest wins
 *   3. otherwise the Margazhi season, if we're in its window
 *
 * Dates are IST calendar days. Tamil-calendar dates (Margazhi, Pongal) shift by a day
 * some years, so verify them each December.
 *
 * Preview any theme with ?festival=margazhi|christmas|newyear|pongal (or ?festival=none).
 */

export type FestivalId = "margazhi" | "christmas" | "newyear" | "pongal";
export type Phase = "soon" | "on" | "after";

type Span = { id: FestivalId; kind: "season" | "festival"; start: string; end: string };

const CALENDAR: Span[] = [
  // 2026–27
  { id: "margazhi", kind: "season", start: "2026-12-16", end: "2027-01-14" },
  { id: "christmas", kind: "festival", start: "2026-12-24", end: "2026-12-25" },
  { id: "newyear", kind: "festival", start: "2026-12-31", end: "2027-01-01" },
  { id: "pongal", kind: "festival", start: "2027-01-14", end: "2027-01-17" },
  // 2027–28
  { id: "margazhi", kind: "season", start: "2027-12-16", end: "2028-01-14" },
  { id: "christmas", kind: "festival", start: "2027-12-24", end: "2027-12-25" },
  { id: "newyear", kind: "festival", start: "2027-12-31", end: "2028-01-01" },
  { id: "pongal", kind: "festival", start: "2028-01-14", end: "2028-01-17" },
];

const DAY = 86_400_000;
const BEFORE = 7;
const AFTER = 2;
const ids: FestivalId[] = ["margazhi", "christmas", "newyear", "pongal"];

/** Days since epoch for an IST calendar date. */
const dayOf = (iso: string) => Math.floor(Date.parse(`${iso}T00:00:00Z`) / DAY);
function istToday(now = new Date()) {
  const ist = new Date(now.getTime() + 330 * 60000);
  return Math.floor(Date.UTC(ist.getUTCFullYear(), ist.getUTCMonth(), ist.getUTCDate()) / DAY);
}

export type Active = { id: FestivalId; phase: Phase; start: string; end: string } | null;

export function activeFestival(today = istToday()): Active {
  const inWindow = CALENDAR.filter((s) => today >= dayOf(s.start) - BEFORE && today <= dayOf(s.end) + AFTER);
  const phaseOf = (s: Span): Phase => (today < dayOf(s.start) ? "soon" : today <= dayOf(s.end) ? "on" : "after");
  const fests = inWindow.filter((s) => s.kind === "festival");
  const started = fests.filter((s) => today >= dayOf(s.start)).sort((a, b) => dayOf(a.start) - dayOf(b.start));
  const upcoming = fests.filter((s) => today < dayOf(s.start)).sort((a, b) => dayOf(a.start) - dayOf(b.start));
  const pick = started[0] ?? upcoming[0] ?? inWindow.find((s) => s.kind === "season");
  return pick ? { id: pick.id, phase: phaseOf(pick), start: pick.start, end: pick.end } : null;
}

/* ───────── client store: decided once per page load (URL override → sessionStorage → calendar) ───────── */

const KEY = "chennai-festival-preview";
let cached: Active | undefined;

function compute(): Active {
  let override: string | null = null;
  try {
    const q = new URLSearchParams(window.location.search).get("festival");
    if (q !== null) sessionStorage.setItem(KEY, q);
    override = q ?? sessionStorage.getItem(KEY);
  } catch {}
  if (override === "none") return null;
  if (override && (ids as string[]).includes(override)) {
    const span = CALENDAR.find((s) => s.id === override)!;
    return { id: override as FestivalId, phase: "on", start: span.start, end: span.end };
  }
  return activeFestival();
}

/** Same value as useFestival, for non-React code running in the browser. */
export const getFestival = (): Active => (cached === undefined ? (cached = compute()) : cached);

const noop = () => () => {};

/** Active festival (null when none, and always null during SSR so markup never mismatches). */
export function useFestival(): Active {
  return useSyncExternalStore(
    noop,
    getFestival,
    () => null,
  );
}
