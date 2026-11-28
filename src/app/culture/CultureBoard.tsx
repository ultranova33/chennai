"use client";

import { useState } from "react";
import { places, type Place } from "@/data/places";
import { mapHref } from "@/lib/mapLink";
import { useNow } from "@/lib/hooks";
import { openState } from "@/lib/time";
import { useLang } from "@/lib/prefs";
import { useT } from "@/lib/i18n";
import { Kuthuvilakku } from "@/components/art/TileArt";
import { CardGrid, Chip, CtaLink, Empty, PageHero, PlaceCard, SectionTitle } from "@/components/dash/Kit";

type GroupId = "temples" | "churches" | "mosques" | "performing" | "arts";
const GROUPS: { id: GroupId; en: string; ta: string; kicker: string; test: (p: Place) => boolean; notes: string }[] = [
  { id: "temples", en: "Temples", ta: "கோவில்கள்", kicker: "Pallava · Chola · Dravidian", test: (p) => !!p.tags?.includes("temple"), notes: "Before you go" },
  { id: "churches", en: "Churches", ta: "தேவாலயங்கள்", kicker: "Gothic spires to a hilltop shrine", test: (p) => !!p.tags?.includes("church"), notes: "Before you go" },
  { id: "mosques", en: "Mosques", ta: "மசூதிகள்", kicker: "Granite and light", test: (p) => !!p.tags?.includes("mosque"), notes: "Before you go" },
  { id: "performing", en: "Dance and music", ta: "நடனமும் இசையும்", kicker: "Bharatanatyam · Carnatic · sabhas", test: (p) => !!p.tags?.some((t) => t === "dance" || t === "music"), notes: "Good to know" },
  { id: "arts", en: "Arts and heritage", ta: "கலையும் பாரம்பரியமும்", kicker: "Studios, sculpture, living museums", test: (p) => !!p.tags?.some((t) => t === "art" || t === "museum"), notes: "Good to know" },
];

const culture = places.filter((p) => p.category === "culture");
const groupOf = (p: Place) => GROUPS.find((g) => g.test(p))?.id ?? "arts";

const ETIQUETTE = [
  { k: "Dress", v: "Cover shoulders and knees at temples and churches; at mosques, cover head, arms and legs too." },
  { k: "Footwear", v: "Shoes off at temple and mosque entrances. Most have a counter or a corner by the gate." },
  { k: "Photos", v: "No photography inside sanctums; ask before photographing people or rituals." },
  { k: "Quiet", v: "Respect prayer times, and keep silent during concerts and performances." },
];

export default function CultureBoard() {
  const lang = useLang();
  const t = useT();
  const now = useNow();
  const [group, setGroup] = useState<GroupId | "all">("all");
  const [openOnly, setOpenOnly] = useState(false);

  const visible = (g: GroupId) =>
    culture.filter((p) => groupOf(p) === g && (!openOnly || !now || openState(p.hours, p.closed, now)?.open));
  const shown = group === "all" ? GROUPS : GROUPS.filter((g) => g.id === group);
  const total = shown.reduce((n, g) => n + visible(g.id).length, 0);

  return (
    <main className="relative z-10 flex-1 px-4 md:px-10 pt-6 md:pt-10 pb-28 space-y-10">
      <PageHero
        script="kalaachaaram"
        title={lang === "ta" ? "கலாச்சாரம்" : "Culture"}
        tamil="கோவில், சபா, கோலம், கலை"
        intro="Temple bells before sunrise, church spires by the sea, a 1795 granite mosque, and the dance halls of Kalakshetra. One city, many prayers, and a whole season of music."
        field="#B3285A"
        art={<Kuthuvilakku className="w-full h-auto" />}
      >
        <CtaLink href={mapHref({ layer: "culture" })}>Explore cultural spots on the map →</CtaLink>
      </PageHero>

      {/* Printed notice */}
      <section aria-label="Before you go" className="relative bg-paper-3 border-[1.5px] border-ink rounded-3xl p-5 md:p-7 shadow-[5px_5px_0_var(--rani)]">
        <span className="absolute -top-3 left-6 bg-rani text-paper-3 rounded-full px-3 py-0.5 font-display uppercase tracking-[0.18em] text-[12px]">Before you go</span>
        <dl className="grid sm:grid-cols-2 lg:grid-cols-4 gap-4 md:gap-6 mt-1">
          {ETIQUETTE.map((e) => (
            <div key={e.k}>
              <dt className="font-display font-extrabold uppercase tracking-[0.08em] text-lg leading-none">{e.k}</dt>
              <dd className="text-[14px] leading-snug mt-1.5 text-ink/90">{e.v}</dd>
            </div>
          ))}
        </dl>
      </section>

      <div className="flex gap-2 overflow-x-auto no-scrollbar -mx-4 px-4 md:mx-0 md:px-0 md:flex-wrap">
        <Chip active={group === "all"} onClick={() => setGroup("all")}>All · {culture.length}</Chip>
        {GROUPS.map((g) => (
          <Chip key={g.id} active={group === g.id} onClick={() => setGroup(g.id)}>
            {lang === "ta" ? <span className="font-tamil normal-case">{g.ta}</span> : g.en} · {culture.filter((p) => groupOf(p) === g.id).length}
          </Chip>
        ))}
        <span className="w-px bg-ink/30 mx-1 shrink-0" aria-hidden="true" />
        <Chip active={openOnly} onClick={() => setOpenOnly((v) => !v)}>{t("openNow")}</Chip>
      </div>

      {total === 0 && <Empty>Nothing in this group is open right now. Temples usually reopen around 4 PM.</Empty>}

      {shown.map((g) => {
        const list = visible(g.id);
        if (!list.length) return null;
        return (
          <section key={g.id} aria-label={g.en}>
            <SectionTitle kicker={g.kicker} title={lang === "ta" ? g.ta : g.en} />
            <CardGrid>
              {list.map((p) => (
                <PlaceCard key={p.id} p={p} now={now} notesLabel={g.notes} />
              ))}
            </CardGrid>
          </section>
        );
      })}
    </main>
  );
}
