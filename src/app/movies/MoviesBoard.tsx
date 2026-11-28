"use client";

import { useState } from "react";
import { cinemaFigures, cinemaTimeline, places } from "@/data/places";
import { mapHref } from "@/lib/mapLink";
import { useNow } from "@/lib/hooks";
import { norm } from "@/lib/chat/engine";
import { useLang } from "@/lib/prefs";
import { CinemaReel } from "@/components/art/TileArt";
import { CardGrid, CtaLink, Empty, PageHero, PlaceCard, SectionTitle } from "@/components/dash/Kit";

const theatres = places.filter((p) => p.category === "theatre");
const spots = places.filter((p) => p.category !== "theatre" && p.category !== "food" && p.items?.length && (p.category === "movie_spot" || p.alsoIn?.includes("cinema")))
  .concat(places.filter((p) => p.category === "food" && p.alsoIn?.includes("cinema")));
const FILMS = [...new Set(spots.flatMap((p) => p.items ?? []).filter((f) => !/sequence|legacy|since/i.test(f)))];

const LEGEND_INKS = ["#B23A22", "#2B3768", "#12706B", "#B3285A"];
const initials = (names: string) =>
  names
    .split(" and ")
    .map((n) => n.replace(/\./g, "").split(" ").filter(Boolean).map((w) => w[0]).join("").slice(-3))
    .join(" · ");

/** Sprocket holes for the film strip */
const sprockets = {
  backgroundImage:
    "radial-gradient(circle at 50% 50%, var(--paper) 0 3.2px, transparent 3.6px), radial-gradient(circle at 50% 50%, var(--paper) 0 3.2px, transparent 3.6px)",
  backgroundSize: "22px 14px, 22px 14px",
  backgroundPosition: "0 0, 0 100%",
  backgroundRepeat: "repeat-x, repeat-x",
};

export default function MoviesBoard() {
  const lang = useLang();
  const now = useNow();
  const [film, setFilm] = useState("");
  const q = norm(film).trim();
  const shownSpots = q ? spots.filter((p) => norm([p.name.en, p.area, ...(p.items ?? [])].join(" ")).includes(q)) : spots;
  const suggestions = q ? FILMS.filter((f) => norm(f).includes(q)).slice(0, 6) : ["Vikram", "Alaipayuthey", "OK Kanmani", "Aayutha Ezhuthu", "Nanban"];

  return (
    <main className="relative z-10 flex-1 px-4 md:px-10 pt-6 md:pt-10 pb-28 space-y-14">
      <PageHero
        script="cinema-na chennai"
        title={lang === "ta" ? "சினிமா" : "Madras talkies"}
        tamil="கோலிவுட்டின் வீடு"
        intro="The city that built Tamil cinema: studio lots in Kodambakkam, first-day-first-show roars at single screens, and streets you've seen in a hundred films."
        field="#E2A12A"
        art={<CinemaReel className="w-full h-auto" />}
      >
        <CtaLink href={mapHref({ layer: "cinema" })}>Map the theatres and shooting spots →</CtaLink>
      </PageHero>

      {/* Briefest history, as a film strip */}
      <section aria-label="History">
        <SectionTitle kicker="Nine decades in four frames" title="The briefest history" />
        <div className="rounded-2xl bg-ink py-[14px] -mx-4 md:mx-0" style={sprockets}>
          <ol className="flex md:grid md:grid-cols-4 gap-3 overflow-x-auto no-scrollbar px-3">
            {cinemaTimeline.map((e, i) => (
              <li key={e.era} className="shrink-0 w-[78%] sm:w-[46%] md:w-auto rounded-lg bg-paper-3 p-4 md:p-5">
                <span className="font-display uppercase tracking-[0.18em] text-[12px] text-brick">
                  Reel {i + 1} · {e.era}
                </span>
                <h3 className="font-display font-extrabold uppercase text-xl leading-tight mt-1.5">{e.title}</h3>
                <p className="text-[14px] leading-snug mt-2 text-ink/90">{e.text}</p>
              </li>
            ))}
          </ol>
        </div>
      </section>

      {/* Legends */}
      <section aria-label="Legends">
        <SectionTitle kicker="The names on the posters" title="Legends" />
        <div className="grid grid-cols-[minmax(0,1fr)] sm:grid-cols-2 lg:grid-cols-4 gap-4">
          {cinemaFigures.map((f, i) => (
            <article key={f.names} className="rounded-2xl overflow-hidden border-[1.5px] border-ink" style={{ background: LEGEND_INKS[i], color: "#F6ECD6" }}>
              <div className="h-28 flex items-center justify-center border-b-2 border-dashed border-[#F6ECD6]/40">
                <span className="font-display font-extrabold text-4xl tracking-[0.06em]" style={{ textShadow: "2px 2px 0 rgba(0,0,0,.25)" }}>
                  {initials(f.names)}
                </span>
              </div>
              <div className="p-4">
                <h3 className="font-display font-extrabold uppercase text-lg leading-tight tracking-[0.03em]">{f.names}</h3>
                <p className="text-[14px] mt-1.5 opacity-90">{f.line}</p>
              </div>
            </article>
          ))}
        </div>
      </section>

      {/* Theatres */}
      <section aria-label="Iconic theatres">
        <SectionTitle kicker="Popcorn, whistles, FDFS" title="Iconic theatres">
          <CtaLink ghost href={mapHref({ layer: "cinema" })}>On the map →</CtaLink>
        </SectionTitle>
        <CardGrid>
          {theatres.map((p) => (
            <PlaceCard key={p.id} p={p} now={now} badge={p.tags?.includes("fdfs") ? "FDFS" : undefined} />
          ))}
        </CardGrid>
      </section>

      {/* Shooting spots */}
      <section aria-label="Shooting spots">
        <SectionTitle kicker="You've seen these streets" title="Famous shooting spots" />
        <div className="max-w-xl mb-5">
          <label htmlFor="film" className="block font-display uppercase tracking-[0.2em] text-[12px] text-brick mb-2">
            Where was it shot?
          </label>
          <input
            id="film"
            value={film}
            onChange={(e) => setFilm(e.target.value)}
            placeholder="Type a film: Vikram, Alaipayuthey, Nanban…"
            autoComplete="off"
            className="w-full bg-paper-3 border-[1.5px] border-ink rounded-full px-5 py-3 text-[16px] outline-none focus:shadow-[3px_3px_0_var(--turmeric)] placeholder:text-ink-soft/70"
          />
          <div className="flex flex-wrap gap-1.5 mt-2.5">
            {suggestions.map((s) => (
              <button key={s} type="button" onClick={() => setFilm(s)} className="text-[13px] px-3 py-1 rounded-full border border-ink/40 hover:border-ink hover:bg-paper-2 cursor-pointer">
                {s}
              </button>
            ))}
            {film && (
              <button type="button" onClick={() => setFilm("")} className="text-[13px] px-2 py-1 underline underline-offset-4 text-ink-soft cursor-pointer">
                Show all
              </button>
            )}
          </div>
        </div>
        {shownSpots.length ? (
          <CardGrid>
            {shownSpots.map((p) => (
              <PlaceCard key={p.id} p={p} now={now} />
            ))}
          </CardGrid>
        ) : (
          <Empty>That film isn&rsquo;t in the list yet. Try Vikram, Alaipayuthey or OK Kanmani.</Empty>
        )}
      </section>
    </main>
  );
}
