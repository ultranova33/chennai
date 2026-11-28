"use client";

import Link from "next/link";
import type { ReactNode } from "react";
import { layersOf, type Layer, type Place } from "@/data/places";
import { mapHref } from "@/lib/mapLink";
import { useLang } from "@/lib/prefs";
import { useT } from "@/lib/i18n";
import { openState, type IstNow } from "@/lib/time";
import { km, type LatLng } from "@/lib/chat/engine";
import { directionsHref, fixHref } from "@/lib/links";

export const LAYER_INK: Record<Layer, string> = {
  "must-visit": "var(--mayil)",
  "hidden-gems": "var(--indigo)",
  food: "var(--brick)",
  culture: "var(--rani)",
  cinema: "var(--turmeric)",
};

/* ───────── Hero ───────── */

export function PageHero({
  script,
  title,
  tamil,
  intro,
  art,
  field,
  children,
}: {
  script: string;
  title: string;
  tamil: string;
  intro: string;
  art: ReactNode;
  field: string;
  children?: ReactNode;
}) {
  return (
    <section className="grid grid-cols-[minmax(0,1fr)] md:grid-cols-[minmax(0,1fr)_auto] items-end gap-6 md:gap-10">
      <div>
        <span className="block font-script text-brick text-2xl md:text-3xl leading-none">{script}</span>
        <h1 className="font-display font-extrabold uppercase text-[3rem] md:text-[4.8rem] tracking-[0.04em] leading-[0.88] misprint mt-1">{title}</h1>
        <p className="font-tamil font-bold text-brick text-lg md:text-xl mt-2">{tamil}</p>
        <p className="text-[16px] md:text-[17px] leading-relaxed text-ink max-w-xl mt-3">{intro}</p>
        {children && <div className="flex flex-wrap items-center gap-3 mt-5">{children}</div>}
      </div>
      <div className="hidden md:block w-44 h-56 rotate-[2deg]">
        <div className="stamp h-full">
          <div className="stamp-field flex items-center justify-center p-4" style={{ ["--field" as string]: field }}>
            {art}
          </div>
        </div>
      </div>
    </section>
  );
}

/* ───────── Buttons + chips ───────── */

export function CtaLink({ href, children, ghost = false }: { href: string; children: ReactNode; ghost?: boolean }) {
  return (
    <Link
      href={href}
      className={`inline-flex items-center gap-2 rounded-full px-5 py-2.5 font-display font-extrabold uppercase tracking-[0.12em] text-[14px] border-[1.5px] border-ink transition ${
        ghost ? "text-ink hover:bg-paper-2" : "bg-ink text-paper-3 hover:bg-brick hover:border-brick shadow-[3px_3px_0_var(--brick)]"
      }`}
    >
      {children}
    </Link>
  );
}

export function Chip({
  active,
  onClick,
  children,
  dot,
  disabled,
}: {
  active: boolean;
  onClick: () => void;
  children: ReactNode;
  dot?: string;
  disabled?: boolean;
}) {
  return (
    <button
      type="button"
      aria-pressed={active}
      onClick={onClick}
      disabled={disabled}
      className={`shrink-0 inline-flex items-center gap-1.5 rounded-full px-3.5 py-1.5 border-[1.5px] border-ink font-display uppercase tracking-[0.12em] text-[13px] transition-colors cursor-pointer disabled:opacity-50 ${
        active ? "bg-ink text-paper-3" : "bg-paper-3/80 text-ink hover:bg-paper-2"
      }`}
    >
      {dot && <span className="w-2.5 h-2.5 rounded-full" style={{ background: dot }} aria-hidden="true" />}
      {children}
    </button>
  );
}

export function SectionTitle({ kicker, title, children }: { kicker?: string; title: string; children?: ReactNode }) {
  return (
    <div className="flex items-end justify-between gap-4 flex-wrap mb-5">
      <div>
        {kicker && <span className="block font-display uppercase tracking-[0.22em] text-[12px] text-brick mb-1">{kicker}</span>}
        <h2 className="font-display font-extrabold uppercase text-[1.9rem] md:text-[2.4rem] tracking-[0.04em] leading-none">{title}</h2>
      </div>
      {children}
    </div>
  );
}

export function StatusPill({ p, now }: { p: Place; now: IstNow | null }) {
  const st = now ? openState(p.hours, p.closed, now) : null;
  if (!st) return <span className="text-[12px] text-ink-soft">{p.hoursText}</span>;
  return (
    <span className={`inline-block rounded-full px-2.5 py-0.5 text-[12px] font-semibold ${st.open ? "bg-leaf text-paper-3" : "bg-brick/90 text-paper-3"}`}>
      {st.label}
    </span>
  );
}

/* ───────── Place card ───────── */

const kfmt = (n: number) => (n >= 1000 ? `${(n / 1000).toFixed(n >= 10000 ? 0 : 1)}k` : String(n));

export function PlaceCard({
  p,
  now,
  from,
  badge,
  showNotes = true,
  notesLabel,
}: {
  p: Place;
  now: IstNow | null;
  from?: LatLng | null;
  badge?: string;
  showNotes?: boolean;
  notesLabel?: string;
}) {
  const lang = useLang();
  const t = useT();
  const layer = layersOf(p)[0];
  const ink = LAYER_INK[layer];
  const name = (lang === "ta" && p.name.ta) || p.name.en;
  const dist = from && p.coords ? km(from, p.coords) : null;
  const isFilm = p.category === "movie_spot" || (p.alsoIn?.includes("cinema") && p.category !== "food" && p.items);

  return (
    <article className="group relative flex flex-col bg-paper-3 border-[1.5px] border-ink rounded-2xl overflow-hidden transition hover:-translate-y-0.5 hover:shadow-[5px_5px_0_var(--ink)]">
      <span aria-hidden="true" className="h-1.5" style={{ background: ink }} />
      <div className="flex-1 flex flex-col p-4 gap-2">
        <div className="flex items-center justify-between gap-2">
          <span className="flex items-center gap-1.5 font-display uppercase tracking-[0.14em] text-[12px] font-bold" style={{ color: ink }}>
            <span className="w-2 h-2 rounded-full" style={{ background: ink }} aria-hidden="true" />
            {p.sub}
          </span>
          {badge && <span className="rounded-full bg-turmeric text-[#2E1D10] px-2.5 py-0.5 font-display uppercase tracking-[0.12em] text-[11px] font-bold">{badge}</span>}
        </div>

        <h3 className="font-display font-extrabold uppercase text-[1.45rem] tracking-[0.03em] leading-[1.02]">{name}</h3>
        {lang === "ta" && p.name.ta && <p className="text-[12px] text-ink-soft -mt-1">{p.name.en}</p>}

        <p className="text-[13px] text-ink-soft">
          {p.area}
          {dist !== null && <span className="text-ink font-medium"> · {dist < 1 ? `${Math.round(dist * 1000)} m` : `${dist.toFixed(1)} km`} away</span>}
        </p>

        <div className="flex flex-wrap items-center gap-2">
          <StatusPill p={p} now={now} />
          {p.rating && (
            <span className="text-[12.5px] text-ink-soft">
              <span className="text-turmeric">★</span> {p.rating.toFixed(1)} · {kfmt(p.reviews ?? 0)} reviews
            </span>
          )}
        </div>

        {!!p.items?.length && (
          <div className="flex flex-wrap gap-1.5 mt-1">
            {isFilm && <span className="text-[12px] font-semibold mr-0.5 self-center">Shot here:</span>}
            {p.items.slice(0, 4).map((it) => (
              <span key={it} className="text-[12.5px] px-2 py-0.5 rounded-full bg-paper-2 border border-ink/15">
                {it}
              </span>
            ))}
          </div>
        )}

        {showNotes && p.notes && (
          <p className="text-[13.5px] leading-snug text-ink/90 mt-1">
            {notesLabel && <span className="font-semibold">{notesLabel}: </span>}
            {p.notes}
          </p>
        )}
      </div>

      <div className="flex items-center justify-between gap-3 px-4 py-2.5 border-t-[1.5px] border-dashed border-ink/25">
        <a href={fixHref(p)} target="_blank" rel="noopener noreferrer" className="text-[12px] text-ink-soft underline-offset-4 hover:underline hover:text-ink">
          {t("suggestFix")}
        </a>
        <span className="flex items-center gap-4">
          <a
            href={directionsHref(p)}
            target="_blank"
            rel="noopener noreferrer"
            className="shrink-0 font-display font-extrabold uppercase tracking-[0.12em] text-[13px] hover:text-brick"
          >
            {t("directions")} ↗
          </a>
          {p.coords && (
            <Link href={mapHref({ place: p.id })} className="shrink-0 font-display font-extrabold uppercase tracking-[0.12em] text-[13px] hover:text-brick">
              {t("viewOnMap")} →
            </Link>
          )}
        </span>
      </div>
    </article>
  );
}

export function CardGrid({ children }: { children: ReactNode }) {
  return <div className="grid grid-cols-[minmax(0,1fr)] sm:grid-cols-2 xl:grid-cols-3 gap-4 md:gap-5">{children}</div>;
}

export function Empty({ children }: { children: ReactNode }) {
  return <div className="border-[1.5px] border-dashed border-ink/40 rounded-2xl p-8 text-center text-ink-soft">{children}</div>;
}
