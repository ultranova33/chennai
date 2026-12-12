@AGENTS.md

# CHENNAI: city field guide (V1)

One-stop interactive guide to Chennai for tourists and residents. Website first; app features later.
Repo: https://github.com/ultranova33/chennai · Deploy target: Vercel (later, not yet).

## Stack
- Next.js 16 (App Router, `src/`, Cache Components on) · React 19 · TypeScript · Tailwind v4
- `maplibre-gl` with **OpenFreeMap** vector tiles (`https://tiles.openfreemap.org/planet`), free, no key, live OSM data.
- No backend, no API keys, no LLM. Everything is static data + client logic.
- Read `node_modules/next/dist/docs/` before using any Next API you are unsure of (v16 differs from older versions).

## Scope rules (decided with the user)
- IN: live map (sepia Day / dusk-purple Night), Explore (must-visit vs hidden gems), Food (moods, dish search, curated scoring, nearby), Culture, Movies, Anna/Akka mascot with a **hardcoded** recommendation chatbot (rule-based, replies in Tanglish/English), EN/தமிழ் UI toggle, auto-rickshaw page transition.
- OUT for now: collectible stamps, visited badges, metro/MRTS/MTC tags, Google Maps API integration, LLM calls, Margazhi banner, PWA.
- Ratings are **curated editorial scores**, labelled as such. Never present invented numbers as Google/Zomato ratings.

## Design language: "Madras Almanac"
An old printed field guide on aged parchment: letterpress rules, riso misprint headlines, India Post–style ink stamps,
ticket stubs, kolam borders, a hand-tinted city chart. Night = "Marina midnight" (indigo paper, jasmine ink, sodium-lamp gold).
Mood board: folk-sticker sheets, Kapaleeshwarar gopuram art, Central Station at dusk, retro Madras Lighthouse poster, India Post stamps, Chennai autos.
- Home: masthead (almanac line, CHENNAI + சென்னை, section ribbon) → sticky framed map with layer chips + compass | stamp collage (5 doorways) → kolam rule → mood tickets.
- Stamps: each has its own ink field (mayil, brick, indigo, rani, turmeric), printed objects, same inks in Day and Night.
- Illustrations: hand-built SVG, one shared palette (`src/components/art/palette.ts`), outline weight 2.2, zari detail lines. All South Indian subjects.
- Anna (white shirt, gold-bordered veshti) and Akka (rani Kanjeevaram, mayil border, jasmine) are young and brown-skinned; bottom-right corner on every page.
- Never generic: no default Tailwind palette, no glassmorphism, no soft rounded-card soup, no emoji. Hard ink shadows (`4px 4px 0 var(--ink)`) instead of blur shadows.

### Colour tokens (`src/app/globals.css`, switched by `html[data-theme]`)
| token | Day (parchment) | Night (Marina midnight) |
|---|---|---|
| `--paper` / `--paper-2` / `--paper-3` | `#EFE2C6` / `#E5D3AF` / `#F7EEDB` | `#151A2E` / `#1D2440` / `#232B4B` |
| `--ink` / `--ink-soft` | `#2E1D10` / `#6A4F35` | `#EFE2C6` / `#B9AE95` |
| `--brick` (kumkum) | `#A8361F` | `#E0694A` |
| `--turmeric` (manjal) | `#D3921C` | `#E9AE3E` |
| `--mayil` (peacock) | `#0F5E5B` | `#46B3A8` |
| `--rani` | `#A3224E` | `#E06A93` |
| `--indigo` (Madras check) | `#2B3768` | `#8FA2E0` |
| `--leaf` (banana leaf) | `#4E7A2C` | `#8DBB5E` |
| `--zari` (gold) | `#B88A2E` | `#D9AE55` |

### Type: "Retro poster" pairing (locked)
- Display / labels: **Big Shoulders** → `font-display` (uppercase, tracked). Big headlines get `.misprint`.
- One type system in both languages: Latin always Big Shoulders / DM Sans; Tamil glyphs fall through to Anek Tamil (condensed in display). Never swap whole fonts by `lang`.
- Script accent: **Yellowtail** → `font-script` (one short phrase per section at most)
- Body / UI: **DM Sans** 16px → `font-body`
- Tamil: **Anek Tamil** → `font-tamil` (auto when `html[lang=ta]`)

### Theme, motion
- `html[data-theme="day"|"night"]`; pref `day | night | auto` in `localStorage["chennai-theme"]`; auto = IST 06:00–18:00 day. Applied pre-paint by `InlineScript`.
- Auto-rickshaw transition: 5 s first load per session, ~1.5 s per route change, thick white smoke puffs; reduced motion → fade.

## Architecture
- One `Place` entity (`src/data/places.ts`) powers map pins, all dashboards and the mascot. Facets: `food`, `culture`, `cinema`, `explore`.
- Every "view on map" CTA uses `mapHref()` from `src/lib/mapLink.ts` → `/?place=<id>&layer=<layer>`; the Home map reads the URL.
- i18n: `src/lib/i18n.ts` dictionary + `useLang()`; `localStorage["chennai-lang"]` = `en | ta`.
- Chains: `src/data/chains.ts` is GENERATED from OpenStreetMap (Overpass, mirror maps.mail.ru; overpass-api.de bans this IP): 40 chains, 323 branches, category "chain", layer "chains" (own map chip, hidden from All, kept out of `places`; use `allPlaces`/`placeById`). Chat: `findChains`/`chainReply` in engine.ts. Regenerate by re-querying named eateries in bbox 12.78,80.00,13.26,80.35 and re-running a generator; never hand-edit.
- Data: `src/data/places.ts` (121 curated spots: the user's master directory plus later additions; categories food / movie_spot / theatre / culture / must_visit / gem; hours as "HH:MM-HH:MM,..." slots in IST; coords are hand-placed APPROXIMATIONS, entries without an address have no pin). `src/data/moods.ts` = moods with IST hour windows + matchers.
- Anna/Akka chat: `src/lib/chat/engine.ts` (+ `knowledge.ts` FAQs, Tamil/Tanglish word maps, small talk; `fuzzy.ts` typo repair + did-you-mean), deterministic, no LLM. Also: open-at-time/day filters, top N, more/list, compare, directions, surprise me, `?show=` map sets. Also: conversational day-out planner (asks who → interests → when, skipping what was already said; interest-driven slots, food crawl, group mixes; known-hours spots only) ("bored / where do we go on Sunday / 5 friends, 19") with group templates (friends/family/couple/solo), per-slot open checks, "Another plan" / "Family version" follow-ups; film stars → never a private home, a fan trail of their shooting spots + FDFS theatres (`STARS` in places.ts). Extracts place names, dishes, kinds, moods, areas, film titles and modifiers (open now, near me, veg, late, best); follow-ups refine the previous query; attribute answers (timings, dress code, entry, what to order); AND-filter → relax → rank (Bayesian rating, open-now, night boost, distance). Effects: theme, persona, map focus. Test script lives outside the repo.
- Mood tickets: time-aware (IST), only moods with spots open now, reshuffled each page load, then "plan ahead" fillers.
- Dashboards: `/explore` (must-visit vs hidden gems, ?tab=), `/food` (craving search + mood picker + open/veg/near; score = 3·mood + 2.5·dish + 3·quality + 2.5·proximity + 1·open), `/culture` (grouped faith/performing/arts with etiquette notes), `/movies` (film-strip timeline, legends, theatres, film-searchable shooting spots). Shared UI in `src/components/dash/Kit.tsx`; `useNow()` (IST clock, null on server) and `useNearMe()` in `src/lib/hooks.ts`.
- Home: "Right now" band (AskBar → chat, live mood tickets) above the sticky map + stamp collage.
- Festive themes: `src/lib/festival.ts` (calendar, 7 days before → 2 days after, overlap rules, `?festival=` preview) + `src/data/festivals.ts` (copy, inks) + `src/components/Festive.tsx` (banner, ornaments, sky, mascot prop). Palettes via `html[data-festival]` in globals.css; festival moods in moods.ts (`festival` field).
- Links: `src/lib/links.ts` (Google Maps directions by name, GitHub-issue feedback). No em dashes in copy or comments.
- Map: GeoJSON source with clustering, pins coloured by layer, selected-pin ring, cooperative gestures (Ctrl+scroll / two fingers).
- Client state lives in tiny external stores (`useSyncExternalStore`), no state library.

## Conventions
- Server Components by default; `"use client"` only for map, toggles, mascot, transition.
- Colours only via tokens; never raw hex in components (illustration SVGs may use the token vars or the palette hexes above).
- Copy: sentence case in body, uppercase only in Big Shoulders labels. Warm, local, short.
