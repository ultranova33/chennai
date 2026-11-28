"use client";

import { useSyncExternalStore } from "react";
import { MOODS, type Mood } from "@/data/moods";
import { places } from "@/data/places";
import { openChat } from "@/lib/mascot";
import { useLang } from "@/lib/prefs";
import { inWindow, istNow, openState } from "@/lib/time";
import { getFestival } from "@/lib/festival";

const SHOW = 4;

type Pick = { mood: Mood; open: number; label: string; festive?: boolean };

const hourLabel = (h: number) => `${h % 12 || 12} ${h < 12 || h === 24 ? "AM" : "PM"}`;

/**
 * Smart, rotating moods, reshuffled on every page load:
 *   1. moods that suit this hour in Chennai AND have spots open right now
 *   2. other moods with spots open right now
 *   3. "plan ahead" moods, soonest first, labelled with when they start
 * Within tiers 1–2 the shuffle is weighted toward moods with more open spots.
 */
function choose(): Pick[] {
  const now = istNow();
  const hour = Math.floor(now.minutes / 60);
  const fest = getFestival();
  const festive = fest ? MOODS.filter((m) => m.festival === fest.id) : [];
  const all = MOODS.filter((m) => !m.festival).map((mood) => {
    const open = places.filter(mood.match).filter((p) => openState(p.hours, p.closed, now)?.open).length;
    return { mood, open, fits: inWindow(hour, mood.hours), r: Math.random() * (1 + Math.log2(1 + open)) };
  });
  const byLuck = (a: { r: number }, b: { r: number }) => b.r - a.r;
  const tier1 = all.filter((x) => x.fits && x.open > 0).sort(byLuck);
  const tier2 = all.filter((x) => !x.fits && x.open > 0).sort(byLuck);
  const startsIn = (m: Mood) => Math.min(...m.hours.map(([a]) => (a - hour + 24) % 24 || 24));
  const tier3 = all.filter((x) => x.open === 0).sort((a, b) => startsIn(a.mood) - startsIn(b.mood) || byLuck(a, b));

  // Festival moods lead while the theme is on (two of them, shuffled)
  const festPicks: Pick[] = festive
    .map((mood) => ({ mood, open: places.filter(mood.match).filter((p) => openState(p.hours, p.closed, now)?.open).length, r: Math.random() }))
    .sort((a, b) => b.r - a.r)
    .slice(0, 2)
    .map(({ mood, open }) => ({ mood, open, festive: true, label: open > 0 ? `Festival pick · ${open} open now` : "Festival pick" }));

  return [...festPicks, ...[...tier1, ...tier2, ...tier3].slice(0, SHOW - festPicks.length).map(({ mood, open }) => {
    const nextStart = mood.hours.map(([a]) => a).sort((a, b) => ((a - hour + 24) % 24) - ((b - hour + 24) % 24))[0];
    return { mood, open, label: open > 0 ? `${open} open now` : `Plan ahead · from ${hourLabel(nextStart)}` };
  })];
}

// Chosen once per page load (a refresh reshuffles); the server renders placeholders.
let cached: Pick[] | null = null;
const getPicks = () => (cached ??= choose());
const noop = () => () => {};

export default function MoodTickets() {
  const lang = useLang();
  const picks = useSyncExternalStore(noop, getPicks, () => null);

  return (
    <div className="flex gap-3 overflow-x-auto no-scrollbar py-1 -mx-4 px-4 md:mx-0 md:px-0 md:flex-wrap min-h-[70px]">
      {(picks ?? Array.from({ length: SHOW }, () => null)).map((p, i) =>
        p ? (
          <button
            key={p.mood.id}
            type="button"
            onClick={() => openChat(p.mood.en)}
            className="ticket shrink-0 cursor-pointer text-left transition-transform hover:-translate-y-1 focus-visible:outline-2 focus-visible:outline-brick bubble-in"
            style={{ rotate: `${(i % 2 ? 1 : -1) * 0.8}deg`, animationDelay: `${i * 70}ms` }}
          >
            <span className="flex items-stretch rounded-[6px]" style={{ background: p.mood.ink, color: "#F6ECD6" }}>
              <span className="pl-5 pr-4 py-3 border-r-2 border-dashed border-[#F6ECD6]/50 flex flex-col justify-center">
                <span className="font-display uppercase tracking-[0.2em] text-[10px] opacity-85">
                  {p.label}
                </span>
                <span className="font-display font-extrabold uppercase tracking-[0.05em] text-[18px] leading-tight whitespace-nowrap">
                  {lang === "ta" ? <span className="font-tamil normal-case">{p.mood.ta}</span> : p.mood.en}
                </span>
              </span>
              <span className="pl-3 pr-5 flex items-center font-display font-extrabold text-xl" aria-hidden="true">
                →
              </span>
            </span>
          </button>
        ) : (
          <span key={i} aria-hidden="true" className="ticket shrink-0 w-56 h-[66px] rounded-[6px] bg-paper-2" />
        ),
      )}
    </div>
  );
}
