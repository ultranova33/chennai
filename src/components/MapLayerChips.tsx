"use client";

import Link from "next/link";
import { useSearchParams } from "next/navigation";
import type { Layer } from "@/data/places";
import { mapHref } from "@/lib/mapLink";
import { useT, type DictKey } from "@/lib/i18n";

const CHIPS: { layer?: Layer; key: DictKey; dot: string }[] = [
  { key: "all", dot: "var(--ink)" },
  { layer: "must-visit", key: "mustVisit", dot: "var(--mayil)" },
  { layer: "hidden-gems", key: "hiddenGems", dot: "var(--indigo)" },
  { layer: "food", key: "food", dot: "var(--brick)" },
  { layer: "culture", key: "culture", dot: "var(--rani)" },
  { layer: "cinema", key: "movies", dot: "var(--turmeric)" },
];

/** Filter the map pins; writes ?layer= so every CTA in the app can deep-link here. */
export default function MapLayerChips() {
  const t = useT();
  const current = useSearchParams().get("layer");
  return (
    <div className="flex gap-1.5 overflow-x-auto no-scrollbar">
      {CHIPS.map((c) => {
        const active = (c.layer ?? null) === current;
        return (
          <Link
            key={c.key}
            href={mapHref({ layer: c.layer })}
            scroll={false}
            className={`shrink-0 flex items-center gap-1.5 px-2.5 py-1 border-[1.5px] border-ink font-display uppercase text-[12px] tracking-[0.14em] transition-colors ${
              active ? "bg-ink text-paper-3" : "bg-paper-3/90 text-ink hover:bg-paper-2"
            }`}
          >
            <span className="w-2 h-2 rounded-full" style={{ background: c.dot }} aria-hidden="true" />
            {t(c.key)}
          </Link>
        );
      })}
    </div>
  );
}
