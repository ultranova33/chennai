"use client";

import { useEffect, type CSSProperties, type ReactNode } from "react";
import { useFestival, type FestivalId } from "@/lib/festival";
import { FESTIVALS } from "@/data/festivals";
import { openChat } from "@/lib/mascot";
import { useLang } from "@/lib/prefs";
import { Burst, Kolam, MusicNotes, PongalPot, Sparkler, StarLantern, Sugarcane } from "./art/FestiveArt";

const fmt = (iso: string) => new Date(`${iso}T00:00:00`).toLocaleDateString("en-IN", { day: "numeric", month: "short" });

/** Writes html[data-festival] (drives the palette in globals.css) and draws the drifting particles. */
export function FestiveLayer() {
  const f = useFestival();
  useEffect(() => {
    const el = document.documentElement;
    if (f) el.dataset.festival = f.id;
    else delete el.dataset.festival;
  }, [f]);
  if (!f) return null;
  return <FestiveSky id={f.id} />;
}

const SKY: Record<FestivalId, { colors: string[]; shape: "petal" | "star" | "confetti" }> = {
  margazhi: { colors: ["#F2A51F", "#F6E9D2", "#D2336F"], shape: "petal" },
  christmas: { colors: ["#E8C066", "#F6ECD6", "#C8202B"], shape: "star" },
  newyear: { colors: ["#E8C066", "#D2336F", "#3FA39A", "#F6ECD6"], shape: "confetti" },
  pongal: { colors: ["#F2A51F", "#6E8F2E", "#F6E9D2"], shape: "petal" },
};

function FestiveSky({ id }: { id: FestivalId }) {
  const { colors, shape } = SKY[id];
  return (
    <div aria-hidden="true" className="festive-sky">
      {Array.from({ length: 16 }, (_, i) => {
        const style = {
          left: `${(i * 61) % 100}%`,
          animationDuration: `${16 + ((i * 7) % 10)}s`,
          animationDelay: `${-((i * 3.7) % 18)}s`,
          "--drift": `${((i % 5) - 2) * 18}px`,
          color: colors[i % colors.length],
          scale: `${0.7 + (i % 4) * 0.15}`,
        } as CSSProperties;
        return (
          <span key={i} className={`festive-bit festive-${shape}`} style={style}>
            {shape === "star" ? "✦" : null}
          </span>
        );
      })}
    </div>
  );
}

const BANNER_ART: Record<FestivalId, ReactNode> = {
  margazhi: <Kolam className="w-12 h-12" />,
  christmas: <StarLantern className="w-9 h-14 -mt-3" />,
  newyear: <Burst className="w-12 h-12" />,
  pongal: <PongalPot className="w-12 h-12" />,
};

/** Ribbon under the section nav while a festival theme is on. */
export function FestiveBanner() {
  const f = useFestival();
  const lang = useLang();
  if (!f) return null;
  const t = FESTIVALS[f.id];
  const range = f.start === f.end ? fmt(f.start) : `${fmt(f.start)} to ${fmt(f.end)}`;
  return (
    <section
      aria-label={t.name.en}
      className="bubble-in relative z-10 mx-4 md:mx-10 mt-3 md:mt-4 rounded-2xl overflow-hidden border-[1.5px] border-ink"
      style={{ background: t.ink.bg, color: t.ink.fg }}
    >
      <div className="festive-ribbon h-1.5" style={{ ["--a" as string]: t.ink.accent }} aria-hidden="true" />
      <div className="flex items-center gap-3 md:gap-5 px-3 md:px-6 py-2.5 md:py-3.5">
        <span className="shrink-0 hidden sm:block">{BANNER_ART[f.id]}</span>
        <div className="flex-1 min-w-0">
          <p className="font-display font-extrabold uppercase tracking-[0.06em] text-[1.05rem] sm:text-xl md:text-2xl leading-none">
            {t.headline[f.phase][lang]}
            <span className="hidden sm:inline ml-3 align-middle font-body normal-case tracking-normal text-[12px] font-medium opacity-80">{range}</span>
          </p>
          <p className="hidden md:block text-[14px] leading-snug mt-1.5 opacity-90 max-w-3xl">{t.line[lang]}</p>
        </div>
        <button
          type="button"
          onClick={() => openChat(t.ask)}
          className="shrink-0 rounded-full px-3.5 md:px-5 py-2 md:py-2.5 font-display font-extrabold uppercase tracking-[0.1em] md:tracking-[0.12em] text-[12px] md:text-[14px] cursor-pointer transition hover:-translate-y-0.5"
          style={{ background: t.ink.accent, color: "#2E1D10" }}
        >
          <span className="md:hidden">{lang === "ta" ? "திட்டம்" : "Plan"} →</span>
          <span className="hidden md:inline">{t.askLabel[lang]} →</span>
        </button>
      </div>
    </section>
  );
}

/** Ornaments flanking the CHENNAI wordmark. */
export function FestiveOrnaments() {
  const f = useFestival();
  if (!f) return null;
  const pair: Record<FestivalId, [ReactNode, ReactNode]> = {
    margazhi: [<Kolam key="l" className="w-16 h-16" color="var(--rani)" />, <MusicNotes key="r" className="w-14 h-14" color="var(--ink)" />],
    christmas: [<StarLantern key="l" className="w-14 h-20 festive-swing" />, <StarLantern key="r" className="w-12 h-[4.5rem] festive-swing [animation-delay:-1.5s]" />],
    newyear: [<Burst key="l" className="w-16 h-16 festive-pop" />, <Burst key="r" className="w-14 h-14 festive-pop [animation-delay:-1s]" color="#D2336F" />],
    pongal: [<Sugarcane key="l" className="w-8 h-24 -rotate-12" />, <PongalPot key="r" className="w-16 h-16" />],
  };
  const [l, r] = pair[f.id];
  return (
    <>
      <span aria-hidden="true" className="hidden md:block absolute right-full mr-4 top-1/2 -translate-y-1/2 pointer-events-none">
        {l}
      </span>
      <span aria-hidden="true" className="hidden md:block absolute left-full ml-4 top-1/2 -translate-y-1/2 pointer-events-none">
        {r}
      </span>
    </>
  );
}

/** A small festive prop held beside Anna/Akka. */
export function FestiveProp() {
  const f = useFestival();
  if (!f) return null;
  const prop: Record<FestivalId, ReactNode> = {
    margazhi: <MusicNotes className="w-9 h-9 festive-float" color="var(--ink)" />,
    christmas: <StarLantern className="w-8 h-12 festive-swing" />,
    newyear: <Sparkler className="w-6 h-14 festive-pop" />,
    pongal: <Sugarcane className="w-5 h-16 -rotate-6" />,
  };
  return (
    <span aria-hidden="true" className="absolute -left-6 bottom-6 pointer-events-none">
      {prop[f.id]}
    </span>
  );
}

/** Mascot line for the active festival, if any. */
export function useFestiveLine() {
  const f = useFestival();
  const lang = useLang();
  return f ? FESTIVALS[f.id].mascot[lang] : null;
}

/** Intro greeting for the active festival, if any. */
export function useFestiveGreeting() {
  const f = useFestival();
  return f ? FESTIVALS[f.id].greeting : null;
}
