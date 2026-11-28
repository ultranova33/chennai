import { Suspense } from "react";
import MapPanel from "@/components/MapPanel";
import MapLayerChips from "@/components/MapLayerChips";
import StampTile from "@/components/StampTile";
import MoodTickets from "@/components/MoodTickets";
import AskBar from "@/components/AskBar";
import Compass from "@/components/art/Compass";
import { SectionHead } from "@/components/HomeSections";
import { BananaLeafMeal, CinemaReel, Gopuram, HeritageDoor, Kuthuvilakku } from "@/components/art/TileArt";

const art = "w-full h-auto max-h-[8rem] md:max-h-[9.5rem]";

export default function Home() {
  return (
    <main className="relative z-10 flex-1 px-4 md:px-10 pt-5 md:pt-7 pb-28">
      {/* Right now: ask, or pick a live mood, and the map answers */}
      <section aria-label="Right now in Chennai" className="space-y-4">
        <SectionHead title="rightNow" />
        <div className="max-w-3xl">
          <AskBar />
        </div>
        <MoodTickets />
      </section>

      <div className="kolam-rule my-7 md:my-9" />

      <div className="grid grid-cols-[minmax(0,1fr)] lg:grid-cols-[minmax(0,7fr)_minmax(0,5fr)] gap-8 lg:gap-12 items-start">
        {/* The city chart, sticky while the stamps scroll */}
        <section id="city-map" aria-label="Map of Chennai" className="lg:sticky lg:top-4 space-y-3 scroll-mt-4">
          <SectionHead title="mapTitle" sub="mapHint" />
          <Suspense fallback={<div className="h-8" />}>
            <MapLayerChips />
          </Suspense>
          <div className="framed bg-paper-2 h-[62vh] lg:h-[calc(100dvh-13rem)] min-h-[420px]">
            <div className="absolute inset-0 overflow-hidden">
              <Suspense fallback={null}>
                <MapPanel />
              </Suspense>
            </div>
            <Compass className="absolute left-3 bottom-8 w-16 h-16 md:w-20 md:h-20 pointer-events-none opacity-85 z-[2]" />
          </div>
        </section>

        {/* Stamp collage: doorways into each dashboard */}
        <section aria-label="Explore Chennai" className="space-y-5">
          <SectionHead title="doorways" script />
          <div className="grid grid-cols-[minmax(0,1fr)_minmax(0,1fr)] gap-x-4 md:gap-x-5 gap-y-6 pt-1">
            <StampTile href="/explore?tab=must-visit" title="mustVisit" sub="mustVisitSub" field="#12706B" art={<Gopuram className={art} />} tilt={-1.6} className="h-72 md:h-80" />
            <StampTile href="/food" title="food" sub="foodSub" field="#B23A22" art={<BananaLeafMeal className={art} />} tilt={1.2} className="h-72 md:h-80 mt-6" />
            <StampTile
              href="/explore?tab=hidden-gems"
              title="hiddenGems"
              sub="hiddenGemsSub"
              field="#2B3768"
              art={<HeritageDoor className="w-full h-auto max-h-36 md:max-h-40" />}
              tilt={-0.6}
              wide
              className="col-span-2 h-48 md:h-52"
            />
            <StampTile href="/culture" title="culture" sub="cultureSub" field="#B3285A" art={<Kuthuvilakku className={art} />} tilt={0.9} className="h-72 md:h-80" />
            <StampTile href="/movies" title="movies" sub="moviesSub" field="#E2A12A" darkText art={<CinemaReel className={art} />} tilt={-1.3} className="h-72 md:h-80 mt-6" />
          </div>
        </section>
      </div>
    </main>
  );
}
