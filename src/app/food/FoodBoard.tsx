"use client";

import { useMemo, useState } from "react";
import { bayes, places, type Place } from "@/data/places";
import { moodById } from "@/data/moods";
import { CHAINS, chainPlaces } from "@/data/chains";
import Link from "next/link";
import { DISHES, has, hasAny, km, norm } from "@/lib/chat/engine";
import { useNearMe, useNow } from "@/lib/hooks";
import { openState } from "@/lib/time";
import { mapHref } from "@/lib/mapLink";
import { openChat } from "@/lib/mascot";
import { useLang } from "@/lib/prefs";
import { useT } from "@/lib/i18n";
import { BananaLeafMeal } from "@/components/art/TileArt";
import { CardGrid, Chip, CtaLink, Empty, PageHero, PlaceCard, SectionTitle } from "@/components/dash/Kit";

const FOOD_MOODS = ["heritage-tiffin", "filter-coffee-rain", "old-school-mess", "midnight-biryani", "beachside-street", "something-sweet", "fancy-dinner"]
  .map((id) => moodById(id)!)
  .filter(Boolean);

const QUICK = ["Ghee roast", "Biryani", "Filter coffee", "Seafood", "Rose milk", "Parotta"];

const food = places.filter((p) => p.category === "food");
const text = new Map(food.map((p) => [p.id, norm([p.name.en, p.sub, p.area, ...(p.items ?? []), p.notes ?? ""].join(" "))]));
const itemsText = new Map(food.map((p) => [p.id, norm((p.items ?? []).join(" "))]));

/**
 * Multi-attribute score:
 *   3·mood match + 2.5·dish match (signature dish > mention) + 3·quality (Bayesian rating)
 *   + 2.5·proximity (when location is on) + 1 if open now
 */
function useRanking(query: string, moodId: string | null, veg: boolean, openOnly: boolean, loc: { lat: number; lng: number } | null) {
  const now = useNow();
  return useMemo(() => {
    const q = norm(query);
    const concepts = q.trim() ? Object.values(DISHES).filter((words) => hasAny(q, words)) : [];
    const mood = moodId ? moodById(moodId) : null;

    const dishScore = (p: Place) => {
      if (!q.trim()) return 0;
      if (concepts.length) {
        if (concepts.some((w) => hasAny(itemsText.get(p.id)!, w))) return 1;
        if (concepts.some((w) => hasAny(text.get(p.id)!, w))) return 0.6;
        return 0;
      }
      return has(text.get(p.id)!, q.trim()) || text.get(p.id)!.includes(q.trim()) ? 0.8 : 0;
    };

    return food
      .map((p) => {
        const dish = dishScore(p);
        const moodHit = mood ? (mood.match(p) ? 1 : 0) : 0;
        const st = now ? openState(p.hours, p.closed, now) : null;
        const dist = loc && p.coords ? km(loc, p.coords) : null;
        const quality = Math.min(1, Math.max(0, (bayes(p) - 3.8) / 0.9));
        const prox = dist !== null ? Math.max(0, 1 - dist / 8) : 0;
        const score = 3 * moodHit + 2.5 * dish + 3 * quality + 2.5 * prox + (st?.open ? 1 : 0);
        return { p, score, dish, moodHit, open: st?.open, dist };
      })
      .filter((r) => (!mood || r.moodHit) && (!query.trim() || r.dish > 0) && (!veg || r.p.veg) && (!openOnly || r.open))
      .sort((a, b) => b.score - a.score);
  }, [query, moodId, veg, openOnly, loc, now]);
}

export default function FoodBoard() {
  const lang = useLang();
  const t = useT();
  const now = useNow();
  const geo = useNearMe();
  const [query, setQuery] = useState("");
  const [moodId, setMoodId] = useState<string | null>(null);
  const [veg, setVeg] = useState(false);
  const [openOnly, setOpenOnly] = useState(false);
  const ranked = useRanking(query, moodId, veg, openOnly, geo.loc);

  const nearby = geo.loc && !query && !moodId ? ranked.filter((r) => r.dist !== null && r.dist < 5).slice(0, 3) : [];
  const filtered = !!(query || moodId || veg || openOnly);

  return (
    <main className="relative z-10 flex-1 px-4 md:px-10 pt-6 md:pt-10 pb-28 space-y-10">
      <PageHero
        script="pasikudha?"
        title={lang === "ta" ? "உணவு" : "Eat like Madras"}
        tamil="இட்லி முதல் நள்ளிரவு பிரியாணி வரை"
        intro={`${food.length} iconic spots, plus the big chains below: heritage tiffin, military messes, midnight biryani, beachside bajji and the cafés locals actually go to.`}
        field="#B23A22"
        art={<BananaLeafMeal className="w-full h-auto" />}
      >
        <CtaLink href={mapHref({ layer: "food" })}>{t("openOnMap")} →</CtaLink>
        <button
          type="button"
          onClick={() => openChat(query || (moodId ? moodById(moodId)!.en : undefined))}
          className="inline-flex items-center gap-2 rounded-full px-5 py-2.5 font-display font-extrabold uppercase tracking-[0.12em] text-[14px] border-[1.5px] border-ink hover:bg-paper-2 cursor-pointer"
        >
          {t("askThem")}
        </button>
      </PageHero>

      {/* The recommender */}
      <section aria-label="Find food" className="bg-paper-3/70 border-[1.5px] border-ink rounded-3xl p-4 md:p-6 space-y-5">
        <div>
          <label htmlFor="craving" className="block font-display uppercase tracking-[0.2em] text-[12px] text-brick mb-2">
            What are you craving?
          </label>
          <div className="flex items-center gap-2 bg-paper-3 border-[1.5px] border-ink rounded-full pl-4 pr-1.5 py-1.5 focus-within:shadow-[3px_3px_0_var(--brick)]">
            <span aria-hidden="true" className="text-ink-soft">⌕</span>
            <input
              id="craving"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Ghee roast, biryani, rose milk, crab masala…"
              autoComplete="off"
              className="flex-1 min-w-0 bg-transparent py-2 text-[16px] outline-none placeholder:text-ink-soft/70"
            />
            {query && (
              <button type="button" onClick={() => setQuery("")} className="rounded-full px-3 py-1.5 text-[13px] text-ink-soft hover:text-ink cursor-pointer">
                Clear
              </button>
            )}
          </div>
          <div className="flex gap-1.5 flex-wrap mt-2.5">
            {QUICK.map((q) => (
              <button key={q} type="button" onClick={() => setQuery(q)} className="text-[13px] px-3 py-1 rounded-full border border-ink/40 hover:border-ink hover:bg-paper-2 cursor-pointer">
                {q}
              </button>
            ))}
          </div>
        </div>

        <div>
          <span className="block font-display uppercase tracking-[0.2em] text-[12px] text-brick mb-2">Pick a mood</span>
          <div className="flex gap-2 overflow-x-auto no-scrollbar -mx-4 px-4 md:mx-0 md:px-0 md:flex-wrap pb-1">
            {FOOD_MOODS.map((m) => {
              const active = moodId === m.id;
              return (
                <button
                  key={m.id}
                  type="button"
                  aria-pressed={active}
                  onClick={() => setMoodId(active ? null : m.id)}
                  className={`shrink-0 rounded-xl px-4 py-2.5 text-left border-[1.5px] cursor-pointer transition ${active ? "border-ink shadow-[3px_3px_0_var(--ink)] -translate-y-0.5" : "border-transparent opacity-90 hover:opacity-100"}`}
                  style={{ background: m.ink, color: "#F6ECD6" }}
                >
                  <span className="block font-display font-extrabold uppercase tracking-[0.05em] text-[15px] leading-tight whitespace-nowrap">
                    {lang === "ta" ? <span className="font-tamil normal-case">{m.ta}</span> : m.en}
                  </span>
                </button>
              );
            })}
          </div>
        </div>

        <div className="flex flex-wrap gap-2 items-center">
          <Chip active={openOnly} onClick={() => setOpenOnly((v) => !v)}>{t("openNow")}</Chip>
          <Chip active={veg} onClick={() => setVeg((v) => !v)} dot="var(--leaf)">{t("vegOnly")}</Chip>
          <Chip active={!!geo.loc} onClick={() => (geo.loc ? geo.clear() : geo.request())}>
            {geo.status === "asking" ? "Locating…" : t("nearMe")}
          </Chip>
          {filtered && (
            <button
              type="button"
              onClick={() => {
                setQuery("");
                setMoodId(null);
                setVeg(false);
                setOpenOnly(false);
              }}
              className="text-[13px] underline underline-offset-4 text-ink-soft hover:text-ink cursor-pointer ml-1"
            >
              Reset
            </button>
          )}
          {geo.status === "denied" && <span className="text-[13px] text-brick">Location is off, so distance isn&rsquo;t used.</span>}
        </div>
      </section>

      {nearby.length > 0 && (
        <section>
          <SectionTitle kicker="Within 5 km" title="Nearby top picks" />
          <CardGrid>
            {nearby.map((r, i) => (
              <PlaceCard key={r.p.id} p={r.p} now={now} from={geo.loc} badge={i === 0 ? "Closest best" : undefined} showNotes={false} />
            ))}
          </CardGrid>
        </section>
      )}

      <section>
        <SectionTitle kicker={`${ranked.length} spots`} title={filtered ? "Best matches" : "The full list"}>
          <span className="text-[13px] text-ink-soft max-w-xs">Ranked by mood, craving, review-weighted rating{geo.loc ? ", distance" : ""} and whether it&rsquo;s open.</span>
        </SectionTitle>
        {ranked.length ? (
          <CardGrid>
            {ranked.map((r, i) => (
              <PlaceCard key={r.p.id} p={r.p} now={now} from={geo.loc} badge={filtered && i < 3 ? (i === 0 ? "Top pick" : `#${i + 1}`) : undefined} />
            ))}
          </CardGrid>
        ) : (
          <Empty>
            Nothing matches that yet.{" "}
            <button type="button" className="underline underline-offset-4 text-ink cursor-pointer" onClick={() => openChat(query || undefined)}>
              Ask Anna or Akka
            </button>{" "}
            or try another craving.
          </Empty>
        )}
      </section>

      <section aria-label="Chain restaurants">
        <SectionTitle kicker={`${chainPlaces.length} branches`} title="The big names">
          <span className="text-[13px] text-ink-soft max-w-xs">Chain restaurants and their branches, pinned from OpenStreetMap. Tap one to see every outlet on the map.</span>
        </SectionTitle>
        <div className="flex flex-wrap gap-2">
          {CHAINS.map((c) => {
            const ids = chainPlaces.filter((p) => p.tags?.[1] === c.id).map((p) => p.id);
            return (
              <Link key={c.id} href={mapHref({ show: ids })} className="px-3 py-1.5 border-[1.5px] border-ink bg-paper-3 hover:bg-turmeric/30 text-[14px] shadow-[2px_2px_0_var(--ink)]">
                {c.name} <span className="text-ink-soft">{ids.length}</span>
              </Link>
            );
          })}
        </div>
      </section>
    </main>
  );
}
