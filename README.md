# CHENNAI · சென்னை - https://chennai-madras-tn.vercel.app/

**A one-stop, clutter-free field guide to Chennai** for tourists and residents: a live city map, must-visits and hidden gems, an iconic-food recommender, a culture hub, a Kollywood dashboard, and two local guides, **Anna** and **Akka**, who answer in Tanglish and fly the map to the answer.

Built with Next.js 16, React 19, Tailwind v4 and MapLibre. No backend, no API keys, no paid services: everything runs in the browser.

---

## What's inside

| Page | What it does |
|---|---|
| **Home** `/` | "Right now in Chennai": an ask bar and live mood tickets chosen for the current hour (IST). Below it, a sticky, hand-styled live map with clustered pins and layer filters, plus five stamp doorways into the dashboards. |
| **Explore** `/explore` | Must-visits vs hidden gems (`?tab=must-visit` / `?tab=hidden-gems`), with Open now and Near me. |
| **Food** `/food` | Curated iconic spots plus 40 chains and their OpenStreetMap branches. Craving search, mood picker, Open now / Veg only / Near me, ranked by a multi-attribute score. |
| **Culture** `/culture` | Temples, churches, mosques, dance and music, arts and heritage, with live timings and "Before you go" etiquette. |
| **Cinema** `/movies` | A film-strip history, legends, iconic theatres (FDFS badges) and shooting spots you can search by film title. |

**Everywhere:**
- **Day / Night / Auto**, where Auto follows IST (06:00–18:00 is day). It recolours the whole site and the map: a sepia parchment chart by day, "Marina midnight" indigo by night.
- **English / தமிழ்** UI toggle.
- **Auto-rickshaw transition**: 5 seconds on the first visit, about 1.5 seconds between pages, with a smoke trail.
- **Anna / Akka** in the bottom-right corner, with page-specific speech bubbles and a chat drawer.

## Festive themes

The whole site dresses up for **Margazhi, Christmas, New Year and Pongal**. Each theme switches on a week before the festival, stays through it and switches off two days after:

| | Window (2026–27) | What changes |
|---|---|---|
| Margazhi | from Dec 9, and Jan 4–6 between festivals | rani-pink and marigold palette, kolam and music-note ornaments, falling petals, "Sabha hopping" and "Kolam walk" moods |
| Christmas | Dec 17–27 | red and holly palette, swinging star lanterns, falling stars, "Church trail" and "Plum cake run" moods |
| New Year | Dec 28–Jan 3 | indigo and gold palette, firework bursts, confetti, "Countdown by the sea" and "First show" moods |
| Pongal | Jan 7–19 | turmeric and sugarcane palette, sugarcane and pongal pot, "Pongalo pongal" and "Village heritage day" moods |

Each one also adds a festival banner with a "plan a day" button, gives Anna/Akka a festive prop and greeting, and changes the intro greeting. Anna/Akka can answer questions like "what to do on Christmas" or "Pongal in Chennai" all year round. Dates live in `src/lib/festival.ts` (Tamil-calendar dates shift by a day some years, so check them each December).

**Preview any theme:** add `?festival=margazhi`, `christmas`, `newyear` or `pongal` to the URL (`?festival=none` turns it off for that tab).

## Anna & Akka (the chatbot)

A deterministic, rule-based engine (`src/lib/chat/engine.ts`) grounded only in the curated dataset. It doesn't use an LLM, so it costs nothing, answers instantly, and never invents a place.

- **Search by dish, mood, area or kind of place:** "ghee roast in Mylapore", "midnight biryani", "quiet place to read", "temple in Triplicane".
- **Follow-ups refine the last answer:** "open now", "veg only", "near me" (asks for location), "food nearby", "timings", "dress code".
- **Questions about a spot:** "Kapali dress code", "Rayar's Mess timings", "what to order at Ratna Cafe".
- **Films:** "where was Vikram shot?" → Napier Bridge.
- **Day-out planner:** "akka bore adikudhu" → asks *who's coming → what's the vibe → when*, then builds a morning-to-night plan. Every stop is open at its time slot, stops are kept close together, closed spots are named, and you can ask for "Another plan", "Change the vibe" or "Family version".
- **Film stars:** neighbourhood-level answers only ("widely reported to live in Poes Garden"), never a street or a pin, followed by a fan trail of the star's shooting spots and FDFS theatres.
- **Pick your guide:** every visit starts with a choice between Anna and Akka right after the intro (the last pick is pre-selected). "Change your guide" in the footer reopens it.
- **Commands:** "night mode", "talk to Anna".
- **Share a plan:** every day plan has a share button. The link opens the same plan in the chat.

Ranking uses a Bayesian rating (`v/(v+m)·R + m/(v+m)·C`), whether the spot is open now (IST), a Night-mode boost, and distance when location is shared.

## Design: "Madras Almanac"

An old printed field guide on aged parchment: letterpress rules, riso-misprint headlines, India Post-style ink stamps, ticket stubs, kolam borders and hand-built SVG illustrations (gopuram, banana-leaf meal, kuthuvilakku, a heritage door, a film reel, the auto, Anna and Akka).

- **Palette:** Chennai materials. Parchment, sepia ink, Madras brick, manjal, mayil teal, rani pink, Madras-check indigo, banana leaf and zari gold, with Night variants. All are tokens in `src/app/globals.css`.
- **Type:** Big Shoulders (display), DM Sans (body), Yellowtail (accents). Tamil characters fall back to Anek Tamil, so English text looks the same in both languages.

The full design and architecture notes live in [`CLAUDE.md`](CLAUDE.md).

## For visitors

- **Directions** on every card and map pin open Google Maps by name and area, so they land on the real venue even where a pin is approximate.
- **Something wrong? / Suggest a place** links open a pre-filled GitHub issue (swap `FEEDBACK_BASE` in `src/lib/links.ts` for a Google Form any time).
- Link previews (Reddit, WhatsApp) use the generated card at `/opengraph-image`; the tab icon is the auto.
- Vercel Analytics counts page views (no cookies) once deployed.

## Data

`src/data/places.ts` holds 121 curated spots from the project's master directory: food, film locations, theatres, culture, must-visits and gems. It covers hours (IST slots), closed days, ratings and review counts, dishes and films, and etiquette notes. `src/data/moods.ts` maps moods to hours of the day and matching spots.

> **Before launch:** 29 pins were corrected against OpenStreetMap (Nov 2026). The rest are **hand-placed approximations** (usually within a couple of hundred metres). Spots without a specific address (citywide chains, generic late-night joints) have no pin. Ratings are representative baseline figures. Verify hours, closures and ticket prices before going live.

Map data © [OpenStreetMap](https://www.openstreetmap.org/copyright) contributors, with tiles by [OpenFreeMap](https://openfreemap.org).

## Project structure

```
src/
  app/                 routes: / (home), explore, food, culture, movies
  components/          Header, Mascot (chat), CityMap, AutoTransition, AskBar, MoodTickets, StampTile
    art/               hand-built SVG: AutoRickshaw, TileArt, Mascots, Compass, palette
    dash/Kit.tsx       shared dashboard UI: hero, place card, chips
  data/                places.ts (dataset, stars, timeline), moods.ts
  lib/                 chat/engine.ts, mapStyle.ts, prefs.ts (theme/lang), time.ts (IST), hooks.ts, i18n.ts
```

## Run it locally

```bash
npm install      # also copies MapLibre's web worker into /public (postinstall)
npm run dev      # http://localhost:3000
npm run build    # production build; every route is static
npm run lint
```

Requires Node 20+.

## Deploy
**DEPLOYMENT LINK** : https://chennai-madras-tn.vercel.app/
Built for **Vercel**: import the GitHub repo with the default Next.js settings. No environment variables are needed.

---

Printed with filter coffee in Madras.
