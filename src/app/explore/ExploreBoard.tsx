"use client";

import { useRouter, useSearchParams } from "next/navigation";
import { layersOf, places, type Layer } from "@/data/places";
import { mapHref } from "@/lib/mapLink";
import { useNearMe, useNow } from "@/lib/hooks";
import { openState } from "@/lib/time";
import { km } from "@/lib/chat/engine";
import { useLang } from "@/lib/prefs";
import { useT } from "@/lib/i18n";
import { Gopuram, HeritageDoor } from "@/components/art/TileArt";
import { CardGrid, Chip, CtaLink, Empty, PageHero, PlaceCard } from "@/components/dash/Kit";
import { useState } from "react";

const TABS: Record<"must-visit" | "hidden-gems", { en: string; ta: string; blurb: string; ink: string }> = {
  "must-visit": {
    en: "Must-visits",
    ta: "கட்டாயம் பார்க்க",
    blurb: "The icons: the Marina at dawn, a painted gopuram, the fort where Madras began, and a zoo big enough for a whole day.",
    ink: "var(--mayil)",
  },
  "hidden-gems": {
    en: "Hidden gems",
    ta: "மறைந்த முத்துக்கள்",
    blurb: "Where locals slip away: an ancient banyan in Adyar, a 1772 courtyard church, quiet heritage libraries and the surf village down the coast.",
    ink: "var(--indigo)",
  },
};

export default function ExploreBoard() {
  const params = useSearchParams();
  const router = useRouter();
  const lang = useLang();
  const t = useT();
  const now = useNow();
  const geo = useNearMe();
  const [openOnly, setOpenOnly] = useState(false);

  const tab: "must-visit" | "hidden-gems" = params.get("tab") === "hidden-gems" ? "hidden-gems" : "must-visit";
  const setTab = (next: typeof tab) => router.replace(`/explore?tab=${next}`, { scroll: false });

  const count = (l: Layer) => places.filter((p) => layersOf(p).includes(l)).length;
  let list = places.filter((p) => layersOf(p).includes(tab));
  if (openOnly && now) list = list.filter((p) => openState(p.hours, p.closed, now)?.open);
  if (geo.loc) list = [...list].sort((a, b) => (a.coords ? km(geo.loc!, a.coords) : 99) - (b.coords ? km(geo.loc!, b.coords) : 99));

  const info = TABS[tab];

  return (
    <main className="relative z-10 flex-1 px-4 md:px-10 pt-6 md:pt-10 pb-28 space-y-10">
      <PageHero
        script="enga polaam?"
        title={lang === "ta" ? "ஆராயுங்கள்" : "Explore"}
        tamil="சென்னையின் அடையாளங்களும் ரகசியங்களும்"
        intro="Two ways into the city: the landmarks everyone should see once, and the quiet corners locals keep for themselves."
        field={tab === "must-visit" ? "#12706B" : "#2B3768"}
        art={tab === "must-visit" ? <Gopuram className="w-full h-auto" /> : <HeritageDoor className="w-full h-auto" />}
      >
        <CtaLink href={mapHref({ layer: tab })}>
          {t("openOnMap")} →
        </CtaLink>
      </PageHero>

      {/* The split: two ticket-halves */}
      <div role="tablist" aria-label="Explore" className="grid grid-cols-2 max-w-3xl">
        {(Object.keys(TABS) as (keyof typeof TABS)[]).map((k, i) => {
          const active = tab === k;
          return (
            <button
              key={k}
              role="tab"
              aria-selected={active}
              onClick={() => setTab(k)}
              className={`relative text-left px-5 py-4 border-[1.5px] border-ink cursor-pointer transition-colors ${i === 0 ? "rounded-l-2xl" : "rounded-r-2xl -ml-[1.5px]"} ${
                active ? "text-paper-3" : "bg-paper-3/70 text-ink hover:bg-paper-2"
              }`}
              style={active ? { background: TABS[k].ink } : undefined}
            >
              <span className="block font-display uppercase tracking-[0.2em] text-[11px] opacity-80">{count(k)} places</span>
              <span className="block font-display font-extrabold uppercase text-xl md:text-2xl tracking-[0.04em] leading-tight">
                {lang === "ta" ? <span className="font-tamil normal-case">{TABS[k].ta}</span> : TABS[k].en}
              </span>
            </button>
          );
        })}
      </div>

      <div className="space-y-5">
        <p className="max-w-2xl text-[16px] leading-relaxed">{info.blurb}</p>
        <div className="flex flex-wrap gap-2">
          <Chip active={openOnly} onClick={() => setOpenOnly((v) => !v)}>
            {t("openNow")}
          </Chip>
          <Chip active={!!geo.loc} onClick={() => (geo.loc ? geo.clear() : geo.request())}>
            {geo.status === "asking" ? "Locating…" : t("nearMe")}
          </Chip>
          {geo.status === "denied" && <span className="self-center text-[13px] text-brick">Location is off, so the list stays in curated order.</span>}
        </div>

        {list.length ? (
          <CardGrid>
            {list.map((p) => (
              <PlaceCard key={p.id} p={p} now={now} from={geo.loc} />
            ))}
          </CardGrid>
        ) : (
          <Empty>Nothing here is open right now. Turn off “Open now” to plan ahead.</Empty>
        )}
      </div>
    </main>
  );
}
