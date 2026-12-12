import { bayes, layersOf, places, STARS, type Layer, type Place } from "@/data/places";
import { CHAINS, chainPlaces, type Chain } from "@/data/chains";
import { MOODS } from "@/data/moods";
import { FESTIVALS, type FestivalTheme } from "@/data/festivals";
import type { Persona } from "@/lib/mascot";
import type { Theme } from "@/lib/prefs";
import { DAYS, isLateNight, istNow, openState, type Day, type IstNow } from "@/lib/time";
import { mapHref } from "@/lib/mapLink";
import { directionsHref } from "@/lib/links";
import { FAQS, OTHER_CITIES, SMALLTALK, TAMIL_SCRIPT, TANGLISH, tamilPhrase } from "./knowledge";
import { buildVocab, correctTypos, nearestNames } from "./fuzzy";

/**
 * Anna/Akka brain: deterministic, no LLM, grounded only in src/data.
 *
 *   message → normalise → commands / small talk
 *           → extract entities  (place names, dishes, kinds, moods, areas, films, modifiers)
 *           → follow-up?        (only modifiers → refine the previous query)
 *           → attribute answer  ("Rayar's Mess timings", "dress code at Kapali")
 *           → filter (AND across groups, OR within) → relax if empty → rank → reply
 *
 * Ranking: Bayesian rating + open-now + night boost, or distance when "near me"/"near X".
 */

/* ───────────── types ───────────── */

export type LatLng = { lat: number; lng: number };

export type Query = {
  anchor: string | null; // "near Marina"
  dishes: string[];
  kinds: string[];
  moods: string[];
  areas: string[];
  veg: boolean;
  nonVeg: boolean;
  openNow: boolean;
  late: boolean;
  near: boolean;
  best: boolean;
  /** "open at 7 am", "open on Sunday": the time/day the place must be open */
  when?: { day?: Day; minutes?: number };
  /** "top 3": how many to show */
  limit?: number;
  /** "list all", "how many": show names for the whole pool */
  list?: boolean;
  /** ids already shown, so "more" gives new ones */
  exclude?: string[];
  plan?: PlanSpec;
  draft?: PlanDraft;
};

export type Group = "friends" | "family" | "couple" | "solo";
export type PlanSpec = { day: Day; isToday: boolean; group: Group; size?: number; age?: number; interests: Interest[]; seed: number };
export type PlanDraft = { group?: Group; size?: number; age?: number; day?: Day; isToday?: boolean; dayKnown: boolean; interests?: Interest[]; asking: "group" | "interests" | "day" };

export type Card = { id: string; name: string; area: string; status?: string; open?: boolean; rating?: number; line: string; km?: number; pinned: boolean; slot?: string; when?: { day: Day; minutes: number } };
export type ChatAction = { kind: "map"; placeId: string; label: string } | { kind: "link"; href: string; label: string; external?: boolean };
export type ChatEffect =
  | { kind: "theme"; value: Theme }
  | { kind: "persona"; value: Persona }
  | { kind: "focus"; placeId: string; when?: { day: Day; minutes: number } }
  | { kind: "layer"; value: Layer | null };
export type BotReply = {
  text: string;
  cards?: Card[];
  actions?: ChatAction[];
  chips?: string[];
  effects?: ChatEffect[];
  query?: Query;
  needLocation?: boolean;
};
export type Ctx = { persona: Persona; theme: Theme; loc?: LatLng | null; prev?: Query | null; now?: IstNow };

export const STARTER_CHIPS = ["Ghee roast", "Midnight biryani", "Temple near me", "Quiet corner", "Where was Vikram shot?"];

/* ───────────── text utils ───────────── */

export const norm = (s: string) =>
  ` ${s
    .toLowerCase()
    .replace(/['’]/g, "")
    .replace(/[^\p{L}\p{N}\s]/gu, " ")
    .replace(/\s+/g, " ")
    .trim()} `;
export const has = (text: string, phrase: string) => text.includes(` ${phrase.trim()} `);
export const hasAny = (text: string, words: string[]) => words.some((w) => has(text, w));
const hash = (s: string) => [...s].reduce((h, c) => (h * 31 + c.charCodeAt(0)) | 0, 7);

/* ───────────── lexicons ───────────── */

export const DISHES: Record<string, string[]> = {
  "ghee roast": ["ghee roast", "roast dosa", "ghee dosa"],
  dosa: ["dosa", "dosai", "dose", "podi dosa", "masala dosa"],
  idli: ["idli", "idly", "idlis"],
  pongal: ["pongal"],
  vada: ["vada", "vadai", "medu vada"],
  coffee: ["coffee", "kaapi", "kapi", "filter coffee", "degree coffee", "cold brew"],
  biryani: ["biryani", "briyani", "biriyani", "biriani", "dum biryani"],
  parotta: ["parotta", "porotta", "barotta", "kothu", "salna"],
  "chicken 65": ["chicken 65"],
  mutton: ["mutton", "nalli", "paya", "sukka"],
  chicken: ["chicken", "kozhi"],
  seafood: ["fish", "meen", "vanjaram", "prawn", "prawns", "crab", "nethili", "seafood", "coastal"],
  chettinad: ["chettinad"],
  meals: ["meals", "saapadu", "sapadu", "thali", "banana leaf"],
  sweets: ["sweets", "mysurpa", "halwa", "jalebi", "kesari", "mithai"],
  "ice cream": ["ice cream", "icecream", "sorbet", "gelato"],
  lassi: ["lassi"],
  "rose milk": ["rose milk", "rosemilk", "panner soda"],
  bajji: ["bajji", "bonda", "pakora", "pakoda"],
  sundal: ["sundal"],
  atho: ["atho", "bejo", "mohinga", "burmese"],
  chaat: ["chaat", "chole", "tikki", "bhature"],
  sandwich: ["sandwich", "sandwiches"],
  bakery: ["cake", "cakes", "puff", "puffs", "bun", "buns", "bakery"],
  tea: ["tea", "chai", "sulaimani"],
  jigarthanda: ["jigarthanda"],
  falooda: ["falooda"],
  ramen: ["ramen", "gyoza", "japanese"],
  pizza: ["pizza"],
  pancakes: ["pancake", "pancakes", "waffle", "waffles"],
  chocolate: ["hot chocolate", "chocolate"],
  "badam milk": ["badam milk", "badam"],
  "bun butter jam": ["bun butter jam"],
  appam: ["appam", "aappam"],
  andhra: ["andhra", "gongura"],
  kebab: ["kebab", "kebabs"],
  chips: ["banana chips", "chips"],
};

type Kind = { words: string[]; test: (p: Place) => boolean };
const tag = (p: Place, ...t: string[]) => t.some((x) => p.tags?.includes(x));
const KINDS: Record<string, Kind> = {
  temple: { words: ["temple", "temples", "kovil", "koil", "gopuram"], test: (p) => tag(p, "temple") },
  church: { words: ["church", "churches", "basilica", "chapel"], test: (p) => tag(p, "church") },
  mosque: { words: ["mosque", "mosques", "masjid", "dargah"], test: (p) => tag(p, "mosque") },
  beach: { words: ["beach", "beaches", "kadal", "seaside", "shore", "kadarkarai"], test: (p) => tag(p, "beach") },
  theatre: { words: ["theatre", "theater", "theatres", "theaters", "cinema hall", "movie hall", "multiplex", "single screen", "watch a movie", "movie tonight", "fdfs", "drive in"], test: (p) => p.category === "theatre" },
  filmspot: { words: ["shooting spot", "shooting spots", "film location", "film locations", "movie location", "movie locations", "shooting"], test: (p) => p.category === "movie_spot" || (!!p.alsoIn?.includes("cinema") && !!p.items && p.category !== "theatre") },
  museum: { words: ["museum", "museums"], test: (p) => tag(p, "museum") },
  library: { words: ["library", "libraries", "books", "reading"], test: (p) => tag(p, "library") },
  wildlife: { words: ["zoo", "animals", "animal", "wildlife", "safari", "crocodile", "snake", "deer"], test: (p) => tag(p, "wildlife") },
  nature: { words: ["park", "parks", "garden", "nature", "forest", "trees", "greenery"], test: (p) => tag(p, "nature") },
  art: { words: ["art", "gallery", "galleries", "sculpture", "craft", "crafts", "painting"], test: (p) => tag(p, "art") },
  music: { words: ["music", "carnatic", "concert", "kutcheri", "sabha", "margazhi"], test: (p) => tag(p, "music") },
  dance: { words: ["dance", "bharatanatyam", "classical dance"], test: (p) => tag(p, "dance") },
  market: { words: ["market", "markets", "shopping", "bazaar"], test: (p) => tag(p, "market", "shopping") },
  cafe: { words: ["cafe", "cafes", "coffee shop", "hangout"], test: (p) => tag(p, "cafe") || /cafe/i.test(p.sub) },
  fine: { words: ["fine dining", "fancy", "upscale", "luxury", "anniversary"], test: (p) => tag(p, "fine") },
  date: { words: ["date", "romantic", "date night", "couple"], test: (p) => tag(p, "date") },
  kids: { words: ["kids", "children", "family", "kid"], test: (p) => tag(p, "kids") },
  view: { words: ["view", "views", "viewpoint", "skyline", "sunset", "sunrise", "photo", "photos", "instagram"], test: (p) => tag(p, "view", "sunset", "sunrise", "photo") },
  walk: { words: ["walk", "stroll", "walking"], test: (p) => tag(p, "walk") },
  heritage: { words: ["heritage", "history", "historic", "old madras", "colonial", "british", "architecture"], test: (p) => tag(p, "heritage", "history", "architecture") },
  quiet: { words: ["quiet", "peaceful", "calm", "silent", "relax", "alone"], test: (p) => tag(p, "quiet") },
  drive: { words: ["drive", "long drive", "ride"], test: (p) => tag(p, "drive") },
  adventure: { words: ["surf", "surfing", "adventure"], test: (p) => tag(p, "adventure") },
  food: { words: ["food", "eat", "hungry", "pasi", "pasikudhu", "saapidanum", "restaurant", "dinner", "lunch", "breakfast"], test: (p) => p.category === "food" },
};

const AREA_ALIASES: Record<string, string[]> = {
  mylapore: ["mylapore", "mylai"],
  "t nagar": ["t nagar", "tnagar", "thyagaraya nagar"],
  "besant nagar": ["besant nagar", "bessy"],
  "george town": ["george town", "georgetown", "parrys", "parrys corner"],
  "anna salai": ["anna salai", "mount road"],
  ecr: ["ecr", "east coast road"],
};
const AREAS: Record<string, string[]> = (() => {
  const out: Record<string, string[]> = { ...AREA_ALIASES };
  for (const p of places) {
    for (const part of p.area.split(/[/(),]/)) {
      const k = norm(part).trim();
      if (k.length < 3 || /citywide|hangout|quick|street quick/.test(k)) continue;
      out[k] ??= [k];
    }
  }
  return out;
})();

type NameKey = { key: string; id: string };
const NAMES: NameKey[] = places
  .flatMap((p) => [p.name.en, ...(p.aliases ?? [])].map((n) => ({ key: norm(n).trim(), id: p.id })))
  .filter((n) => n.key.length >= 4)
  .sort((a, b) => b.key.length - a.key.length);

type Film = { key: string; title: string; ids: string[] };
const FILMS: Film[] = (() => {
  const map = new Map<string, Film>();
  for (const p of places) {
    if (!layersOf(p).includes("cinema") || p.category === "theatre") continue;
    for (const t of p.items ?? []) {
      if (/sequence|legacy|since/i.test(t)) continue;
      const key = norm(t).trim();
      const f = map.get(key) ?? { key, title: t, ids: [] };
      f.ids.push(p.id);
      map.set(key, f);
    }
  }
  return [...map.values()].sort((a, b) => b.key.length - a.key.length);
})();

const placeText = new Map(places.map((p) => [p.id, norm([p.name.en, p.sub, ...(p.items ?? []), p.notes ?? ""].join(" "))]));

/* ───────────── extraction ───────────── */

type Extract = { q: Query; named: string[]; films: Film[]; ask: "hours" | "dress" | "fee" | "order" | "films" | null };

function extract(text: string): Extract {
  let rest = text;
  const named: string[] = [];
  for (const n of NAMES) {
    if (has(rest, n.key) && !named.includes(n.id)) {
      named.push(n.id);
      rest = rest.replace(` ${n.key} `, " ");
    }
  }
  const films = FILMS.filter((f) => has(text, f.key) && !NAMES.some((n) => n.key === f.key));
  const dishes = Object.entries(DISHES).filter(([, w]) => hasAny(rest, w)).map(([k]) => k);
  // "ghee roast" also contains "roast" etc., drop generic dosa when the specific one matched
  if (dishes.includes("ghee roast")) dishes.splice(dishes.indexOf("dosa"), dishes.includes("dosa") ? 1 : 0);
  // A full mood label ("Heritage tiffin") wins over loose word matches ("heritage")
  const exactMood = MOODS.find((m) => has(text, norm(m.en).trim()));
  const moods = exactMood ? [exactMood.id] : MOODS.filter((m) => hasAny(rest, m.words)).map((m) => m.id);
  // the label's own words ("heritage" in "Heritage tiffin") must not also become kinds
  const kindText = exactMood ? rest.replace(` ${norm(exactMood.en).trim()} `, " ") : rest;
  const kinds = Object.entries(KINDS)
    .filter(([k, v]) => hasAny(kindText, v.words) && !(k === "food" && dishes.length))
    .map(([k]) => k);
  const areas = Object.entries(AREAS).filter(([, w]) => hasAny(rest, w)).map(([k]) => k);
  const nonVeg = /\bnon ?veg\b/.test(text);

  const q: Query = {
    anchor: null,
    dishes,
    kinds,
    moods,
    areas,
    veg: !nonVeg && /\b(veg|vegetarian|pure veg)\b/.test(text),
    nonVeg,
    openNow: /\b(open now|right now|now open|open)\b/.test(text),
    late: /\b(late night|midnight|late|after 11|2 ?am|3 ?am)\b/.test(text),
    near: /\b(near me|nearby|close to me|around me|near by|closest|nearest)\b/.test(text),
    best: /\b(best|top|famous|iconic|must try|popular|legendary|highest rated|best rated|top rated)\b/.test(text),
    list: /\b(how many|list( of| all)?|all the|show all|show me all|every)\b/.test(text),
    limit: readLimit(text),
    when: readWhen(text),
  };

  let ask: Extract["ask"] = null;
  if (/\b(timing|timings|time|hours|open till|closing|opening|when)\b/.test(text)) ask = "hours";
  else if (/\b(dress|wear|attire|etiquette|allowed|rules)\b/.test(text)) ask = "dress";
  else if (/\b(fee|fees|ticket|tickets|entry|cost|price|charge)\b/.test(text)) ask = "fee";
  else if (/\b(what to (eat|order|try)|special|famous for|signature|order)\b/.test(text)) ask = "order";
  else if (/\b(which (movies|films)|movies shot|films shot)\b/.test(text)) ask = "films";

  return { q, named, films, ask };
}

const hasFilters = (q: Query) => !!(q.dishes.length || q.kinds.length || q.moods.length || q.areas.length || q.anchor);
const onlyModifiers = (e: Extract) =>
  !hasFilters(e.q) && !e.named.length && !e.films.length && !!(e.q.openNow || e.q.near || e.q.veg || e.q.nonVeg || e.q.late || e.q.best || e.q.when || e.q.limit || e.q.list);

/* ───────────── geo + presentation ───────────── */

export function km(a: LatLng, c: [number, number]) {
  const R = 6371;
  const dLat = ((c[1] - a.lat) * Math.PI) / 180;
  const dLng = ((c[0] - a.lng) * Math.PI) / 180;
  const x = Math.sin(dLat / 2) ** 2 + Math.cos((a.lat * Math.PI) / 180) * Math.cos((c[1] * Math.PI) / 180) * Math.sin(dLng / 2) ** 2;
  return 2 * R * Math.asin(Math.sqrt(x));
}

function lineFor(p: Place) {
  if (p.category === "food" && p.items?.length) return p.items.slice(0, 3).join(" · ");
  if (p.items?.length && layersOf(p).includes("cinema")) return `Shot here: ${p.items.slice(0, 3).join(", ")}`;
  const n = p.notes ?? p.sub;
  return n.length > 96 ? `${n.slice(0, 94).trimEnd()}…` : n;
}

function card(p: Place, now: IstNow, from?: LatLng | null): Card {
  const st = openState(p.hours, p.closed, now);
  return {
    id: p.id,
    name: p.name.en,
    area: p.area,
    status: st?.label ?? p.hoursText,
    open: st?.open,
    rating: p.rating,
    line: lineFor(p),
    km: from && p.coords ? Math.round(km(from, p.coords) * 10) / 10 : undefined,
    pinned: !!p.coords,
  };
}

function describe(q: Query, films: Film[]) {
  const moodLabels = q.moods.map((m) => MOODS.find((x) => x.id === m)!.en.toLowerCase());
  const bits = [
    ...q.dishes.filter((d) => !moodLabels.some((l) => l.includes(d))),
    ...moodLabels,
    ...(moodLabels.length ? [] : q.kinds.filter((k) => k !== "food").map((k) => (k === "filmspot" ? "film spots" : k))),
    ...films.map((f) => f.title),
  ];
  const where = q.anchor ? `near ${places.find((p) => p.id === q.anchor)!.name.en}` : q.areas.length ? `in ${q.areas.map(title).join(" / ")}` : "";
  return [bits.join(", "), where, q.veg ? "veg" : "", q.openNow ? "open now" : "", q.late ? "late night" : ""].filter(Boolean).join(" · ");
}
const title = (s: string) => s.replace(/\b\w/g, (c) => c.toUpperCase()).replace(/^Ecr$/, "ECR");

const V = {
  anna: { buddy: "machi", done: "Done da!", picks: ["Semma choice machi!", "Idho paaru machi.", "Machi, try this."], hmm: "Hmm, puriyala machi." },
  akka: { buddy: "kanna", done: "Done ma!", picks: ["Kanna, idhu try pannu.", "Super choice kanna!", "Akka's pick for you."], hmm: "Aiyo, puriyala kanna." },
} as const;

/* ───────────── main ───────────── */

export function respond(input: string, ctx: Ctx): BotReply {
  const v = V[ctx.persona];
  const now = ctx.now ?? istNow();
  const text = prepare(input);
  const words = text.trim().split(" ").filter(Boolean);

  if (!words.length) return { text: `Sollu ${v.buddy}, what are you in the mood for?`, chips: STARTER_CHIPS };

  // 0. A plan someone shared (/?plan=id.slot~id.slot)
  if (/^shared plan:/i.test(input.trim())) {
    const parts = input.trim().slice("shared plan:".length).trim().split("~");
    const cards = parts
      .map((part) => {
        const [id, slot] = part.split(".");
        const p = places.find((x) => x.id === id);
        const c: Card | null = p ? { ...card(p, now), slot: decodeURIComponent(slot ?? "") || undefined } : null;
        return c;
      })
      .filter((c): c is Card => c !== null);
    if (!cards.length) return { text: `That plan link looks broken, ${v.buddy}. Want me to make a fresh one?`, chips: ["Plan a day out"] };
    const first = cards.find((c) => c.pinned);
    return {
      text: `Here's the plan someone shared with you, ${v.buddy}. Tap any stop to see it on the map.`,
      cards,
      effects: first ? [{ kind: "focus", placeId: first.id }] : [],
      chips: ["Make me my own plan", "Midnight biryani"],
    };
  }

  // 1. Commands
  const modeWord = /\b(mode|theme|switch|turn|change)\b/.test(text);
  if (modeWord && /\b(night|iravu|dark)\b/.test(text))
    return { text: `${v.done} Night mode on. Marina lights, midnight biryani, ellam ready.`, effects: [{ kind: "theme", value: "night" }], chips: ["Midnight biryani", "Napier Bridge"] };
  if (modeWord && /\b(day|pagal|light)\b/.test(text))
    return { text: `${v.done} Day mode. Filter coffee time!`, effects: [{ kind: "theme", value: "day" }], chips: ["Heritage tiffin", "Filter coffee"] };
  const swap = text.match(/\b(?:talk to|switch to|change to|call|i want|give me) (anna|akka)\b/);
  if (swap) {
    const value = swap[1] as Persona;
    return { text: value === "anna" ? "Anna here machi! Enna venum?" : "Akka here kanna! Sollu, enga polaam?", effects: [{ kind: "persona", value }] };
  }

  // 2. Small talk + help
  if (words.length <= 3 && /^\s*(hi+|hey|hello|vanakkam|yo|hai|hola)\b/.test(text))
    return { text: `Vanakkam ${v.buddy}! Tell me a dish, a mood or a place. I'll find it on the map.`, chips: STARTER_CHIPS };
  if (/\b(thanks|thank you|nandri|tq|thx)\b/.test(text) && !tamilPhrase(text)) return { text: `Nandri ellam venam ${v.buddy}, enjoy Chennai!` };
  const small = SMALLTALK.find((st) => st.test.test(text));
  if (small) return { text: small.reply(v.buddy, Math.floor(now.minutes / 60)), chips: small.chips };

  // 2a. Festivals (works any time of year): what it's like here + where to go
  const festival = Object.values(FESTIVALS).find((fe) => fe.words.some((w) => has(text, w)));
  if (festival) return festivalReply(festival, now, v.buddy);

  // 2b. Film stars: never a private home; offer a fan trail instead
  const star = STARS.find((st) => st.aliases.some((a) => has(text, a)));
  if (star) return fanTrail(star, text, now, v.buddy);

  // 2b2. Tamil phrase helper: "how do I say thank you in Tamil"
  const phrase = tamilPhrase(text);
  if (phrase)
    return {
      text: `"${phrase.word}" is "${phrase.say}" (${phrase.ta}) in Tamil. Say it with a smile, ${v.buddy}!`,
      chips: ["More Tamil phrases", "Ghee roast"],
    };
  if (/\b(more tamil phrases|tamil phrases)\b/.test(text)) {
    const f = FAQS.find((x) => x.id === "language")!;
    return { text: f.text(v.buddy, ctx.persona === "anna" ? "Anna" : "Akka"), chips: f.chips };
  }

  // 2b3. Places outside the guide, and people's homes
  const city = OTHER_CITIES.find((c) => has(text, c));
  if (city && !places.some((p) => hasAny(text, [p.name.en.toLowerCase()])))
    return {
      text: `I only know Chennai and the ECR down to Mahabalipuram, ${v.buddy}. ${/pondi|puducherry|pondy/.test(city) ? "Pondicherry is a popular day trip down the ECR, but that's beyond my map. " : ""}Want ideas for Chennai instead?`,
      chips: ["Surprise me", "Plan a day out", "Midnight biryani"],
    };
  if (/\bwhere (does|do|is)\b.*\b(live|lives|staying|stays|house|home)\b/.test(text) && !/\b(i|we)\b.*\b(stay|live)\b/.test(text))
    return { text: `I don't share where people live, ${v.buddy}, only public places. Ask me for food, temples, films or a day plan instead.`, chips: STARTER_CHIPS };

  // 2b4. FAQs: durable general answers (skipped when the message is really a place/dish search)
  const early = extract(text);
  const specific = early.named.length || early.q.dishes.length || early.films.length;
  const faq = FAQS.find((x) => x.test.test(text) && (!specific || x.id === "suggest" || x.id === "swim"));
  if (faq)
    return {
      text: faq.text(v.buddy, ctx.persona === "anna" ? "Anna" : "Akka"),
      chips: faq.chips,
      actions: faq.link ? [{ kind: "link", href: faq.link.href, label: faq.link.label, external: true }] : undefined,
    };

  const unmapped = UNMAPPED.find((u) => has(text, u.key));
  if (unmapped && !chainHit0(text))
    return {
      text: `${unmapped.name} is a real favourite, ${v.buddy}, but OpenStreetMap has no branches for it yet, so I can't pin it. Send me a Google Maps link with the 'Suggest a place' button and I'll add it.`,
      chips: ["Suggest a place", "Chain restaurants"],
    };

  // 2b5. Chain restaurants and their branches ("sangeetha near me", "how many A2B", "pizza")
  const chainHit = findChains(text);
  if (chainHit && !(early.named.length >= 2) && (!early.named.length || CHAIN_WORDS.test(text)))
    return chainReply(chainHit, text, ctx, now, v);
  if (CHAIN_LIST.test(text))
    return {
      text: `${CHAINS.length} chains on my map, ${chainPlaces.length} branches in all (from OpenStreetMap, so a few may be missing). Pick one, ${v.buddy}.`,
      chips: ["Adyar Ananda Bhavan", "Saravana Bhavan", "Sangeetha", "Vasantha Bhavan", "Buhari", "Domino's"],
      actions: [{ kind: "link", href: mapHref({ layer: "chains" }), label: "See all chains on the map" }],
    };

  // 2c. "I'm bored / where do we go on Sunday / 5 friends" → a day-out plan
  const planReply = early.named.length && ctx.prev?.draft ? null : maybePlan(text, ctx, now, v);
  if (planReply) return planReply;

  // 3. Understand
  const e = extract(text);
  let q = e.q;
  // "Jagannath temple in Kovalam": repeating the named place's own area or type isn't a new filter
  if (e.named.length === 1 && !q.dishes.length && !/\b(near|nearby|around|close to|next to|beside)\b/.test(text)) {
    const np = places.find((p) => p.id === e.named[0])!;
    q = {
      ...q,
      areas: q.areas.filter((ar) => !hasAny(norm(np.area), AREAS[ar])),
      kinds: q.kinds.filter((k) => !KINDS[k].test(np)),
      moods: q.moods.filter((m) => !MOODS.find((x) => x.id === m)!.match(np)),
    };
  }
  const followUp = !!ctx.prev && onlyModifiers(e);
  if (followUp) q = { ...ctx.prev!, ...pickMods(e.q), exclude: undefined };

  // The place we were just talking about, for "Timings?", "Food nearby", "Dress code"
  const prevAnchor = !e.named.length && ctx.prev?.anchor ? places.find((p) => p.id === ctx.prev!.anchor) : undefined;

  // 3b. Directions, "is X open on Sunday", "X vs Y", "more", "surprise me"
  const target = e.named.length ? places.find((p) => p.id === e.named[0]) : prevAnchor;
  if (DIRECTIONS.test(text) && target) return directionsReply(target, v.buddy);
  if (e.named.length === 2 && COMPARE.test(text)) return compareReply(places.find((p) => p.id === e.named[0])!, places.find((p) => p.id === e.named[1])!, now, v.buddy);
  if (target && OPEN_Q.test(text) && !hasFilters(q) && !followUp) return openAnswer(target, e.q.when, now, v.buddy);
  if (SURPRISE.test(text)) return surprise(text, ctx, now, v);
  let moreMode = false;
  if (MORE.test(text) && ctx.prev && !ctx.prev.plan && !ctx.prev.draft && (hasFilters(ctx.prev) || ctx.prev.exclude?.length)) {
    q = { ...ctx.prev };
    moreMode = true;
  }

  // 4. Attribute questions about one named (or just-discussed) place
  if (e.named.length === 1 && e.ask && !hasFilters(q)) return attribute(places.find((p) => p.id === e.named[0])!, e.ask, now, v.buddy);
  if (prevAnchor && e.ask && !hasFilters(e.q)) return attribute(prevAnchor, e.ask, now, v.buddy);

  // 5. Films → where they were shot
  if (e.films.length && !e.named.length) {
    const ids = [...new Set(e.films.flatMap((f) => f.ids))];
    const hits = ids.map((id) => places.find((p) => p.id === id)!);
    const top = hits.find((p) => p.coords) ?? hits[0];
    return {
      text: `${e.films.map((f) => f.title).join(" and ")}: shot at ${hits.map((p) => p.name.en).join(", ")}. Map-la kaatren!`,
      cards: hits.map((p) => card(p, now, ctx.loc)),
      effects: top.coords ? [{ kind: "focus", placeId: top.id }] : [],
      chips: ["More film locations", "Iconic theatres"],
    };
  }

  // 6. Named place(s) on their own → describe
  if (e.named.length && !hasFilters(q) && !followUp) {
    const hits = e.named.map((id) => places.find((p) => p.id === id)!);
    const p = hits[0];
    const st = openState(p.hours, p.closed, now);
    return {
      text: `${p.name.en}, ${p.area}. ${p.notes ?? lineFor(p)}${st ? ` ${st.label}.` : ""}`,
      cards: hits.map((h) => card(h, now, ctx.loc)),
      effects: p.coords ? [{ kind: "focus", placeId: p.id }] : [],
      chips: p.category === "food" ? ["What to order?", `Timings`, "Something nearby"] : ["Timings", p.category === "culture" ? "Dress code" : "Entry fee", "Food nearby"],
      query: { ...emptyQuery(), anchor: p.id },
    };
  }

  // "food near Marina", "temple near Kapali": a named place becomes the anchor
  if (e.named.length && hasFilters(q)) q = { ...q, anchor: e.named[0] };
  // "Something nearby" / "Food nearby" right after a place → search around that place
  if (prevAnchor && /\b(nearby|near by|around|close by|near)\b/.test(text) && !/\bnear me\b/.test(text)) q = { ...q, anchor: prevAnchor.id, near: false };

  const vagueFood =
    q.kinds.length === 1 && q.kinds[0] === "food" && !q.dishes.length && !q.moods.length && !q.areas.length && !q.anchor &&
    !q.openNow && !q.near && !q.veg && !q.nonVeg && !q.late && !q.best && !q.when && !q.list && !q.limit && !followUp && !moreMode;
  if (vagueFood)
    return {
      text: `What are you craving, ${v.buddy}? Pick one below, or tell me a dish, a mood or an area.`,
      chips: ["Heritage tiffin", "Biryani", "Beachside street food", "Something sweet", "Filter coffee", "Midnight biryani"],
    };

  if (!hasFilters(q) && !q.late && !q.best && !q.when) return fallback(v, text);

  // 7. Filter → relax → rank
  const anchorPlace = q.anchor ? places.find((p) => p.id === q.anchor) : undefined;
  const center: LatLng | null = anchorPlace?.coords ? { lng: anchorPlace.coords[0], lat: anchorPlace.coords[1] } : q.near ? ctx.loc ?? null : null;
  if (q.near && !ctx.loc) return { text: `Location kudunga ${v.buddy}, then I'll sort by distance.`, needLocation: true, query: q };

  const relaxed: string[] = [];
  let pool = filter(q, now, center);
  if (!pool.length && q.openNow) {
    pool = filter({ ...q, openNow: false }, now, center);
    if (pool.length) relaxed.push("nothing's open right now, so these open later");
  }
  if (!pool.length && q.areas.length) {
    pool = filter({ ...q, areas: [], openNow: false }, now, center);
    if (pool.length) relaxed.push(`nothing in ${q.areas.map(title).join(" / ")}, but these are close matches`);
  }
  if (!pool.length && q.anchor) {
    pool = filter({ ...q, openNow: false }, now, center, 20);
    if (pool.length) relaxed.push(`nothing within 3.5 km, so these are the closest`);
  }
  if (!pool.length && q.veg) {
    pool = filter({ ...q, veg: false, areas: [], openNow: false }, now, center);
    if (pool.length) relaxed.push("no veg match, these are the closest");
  }
  if (!pool.length)
    return moreMode
      ? { text: `That's everything I have for that, ${v.buddy}. Want to try something else?`, chips: STARTER_CHIPS, query: { ...q, exclude: undefined } }
      : { text: `${v.hmm} I couldn't find ${describe(q, []) || "that"} in my list yet.`, chips: STARTER_CHIPS, query: q };

  const full = rank(pool, q, now, ctx.theme, center);
  const ranked = full.slice(0, q.limit ?? (q.list ? 6 : 4));
  const top = ranked.find((p) => p.coords) ?? ranked[0];
  const lead = v.picks[Math.abs(hash(text)) % v.picks.length];
  const what = describe(q, []);
  const st = openState(top.hours, top.closed, now);

  const chips: string[] = [];
  if (!q.openNow) chips.push("Open now");
  if (!q.near && !q.anchor) chips.push("Near me");
  if (ranked.some((p) => p.category === "food") && !q.veg && !q.nonVeg) chips.push("Veg only");
  if (chips.length < 3) chips.push(ranked[0].category === "food" ? "Something sweet" : "Food nearby");

  const intro = what ? (/^(in|near) /.test(what) ? `${what[0].toUpperCase()}${what.slice(1)}: ` : `For ${what}: `) : "";
  const note = relaxed.length ? ` Note: ${relaxed[0]}.` : "";
  const listText = q.list
    ? `${full.length} ${full.length === 1 ? "spot" : "spots"}${what ? ` for ${what}` : ""}: ${full.slice(0, 14).map((p) => p.name.en).join(", ")}${full.length > 14 ? `, and ${full.length - 14} more` : ""}.${note}`
    : null;
  const mappable = full.filter((p) => p.coords).map((p) => p.id).slice(0, 40);
  const showAll: ChatAction[] = mappable.length > 1 ? [{ kind: "link", href: mapHref({ show: mappable }), label: `Show all ${mappable.length} on the map` }] : [];
  if (full.length > ranked.length) chips.splice(0, 0, "More");

  return {
    text: listText ?? `${lead} ${intro}${top.name.en} in ${top.area}${st ? ` (${st.label.toLowerCase()})` : ""}.${note}`,
    cards: ranked.map((p) => card(p, now, center)),
    actions: showAll.length ? showAll : undefined,
    effects: top.coords ? [{ kind: "focus", placeId: top.id }] : [],
    chips: chips.slice(0, 4),
    query: { ...q, exclude: [...(q.exclude ?? []), ...ranked.map((p) => p.id)] },
  };
}

function emptyQuery(): Query {
  return { anchor: null, dishes: [], kinds: [], moods: [], areas: [], veg: false, nonVeg: false, openNow: false, late: false, near: false, best: false };
}
function pickMods(m: Query): Partial<Query> {
  const out: Partial<Query> = {};
  if (m.openNow) out.openNow = true;
  if (m.near) out.near = true;
  if (m.veg) out.veg = true;
  if (m.nonVeg) out.nonVeg = true;
  if (m.late) out.late = true;
  if (m.best) out.best = true;
  if (m.when) out.when = m.when;
  if (m.limit) out.limit = m.limit;
  if (m.list) out.list = true;
  return out;
}

function filter(q: Query, now: IstNow, center: LatLng | null, radiusKm = 3.5): Place[] {
  return places.filter((p) => {
    if (q.anchor && p.id === q.anchor) return false;
    if (q.anchor && center && (!p.coords || km(center, p.coords) > radiusKm)) return false;
    if (q.dishes.length && (p.category !== "food" || !q.dishes.some((d) => hasAny(placeText.get(p.id)!, DISHES[d])))) return false;
    if (q.kinds.length && !q.kinds.some((k) => KINDS[k].test(p))) return false;
    if (q.moods.length && !q.moods.some((m) => MOODS.find((x) => x.id === m)!.match(p))) return false;
    if (q.areas.length && !q.areas.some((a) => hasAny(norm(p.area), AREAS[a]))) return false;
    if (q.veg && !p.veg) return false;
    if (q.nonVeg && (p.category !== "food" || p.veg)) return false;
    if (q.late && !(isLateNight(p.hours) || tag(p, "late", "night") || p.moods?.includes("midnight-biryani"))) return false;
    if (q.exclude?.includes(p.id)) return false;
    if (q.when) {
      const day = q.when.day ?? now.day;
      const minutes = q.when.minutes ?? (q.when.day && q.when.day !== now.day ? 720 : now.minutes);
      if (openState(p.hours, p.closed, { day, minutes })?.open !== true) return false;
    } else if (q.openNow && openState(p.hours, p.closed, now)?.open !== true) return false;
    return true;
  });
}

function rank(pool: Place[], q: Query, now: IstNow, theme: Theme, center: LatLng | null) {
  const score = (p: Place) => {
    let s = bayes(p) * (q.best ? 4 : 2);
    const st = openState(p.hours, p.closed, now);
    if (st?.open) s += 1.2;
    else if (st && !st.open) s -= 0.6;
    if (theme === "night" && (isLateNight(p.hours) || tag(p, "night"))) s += 0.5;
    if (q.dishes.length) s += q.dishes.filter((d) => hasAny(norm((p.items ?? []).join(" ")), DISHES[d])).length * 0.8;
    // a spot whose whole identity is the dish ("Filter coffee" shop for coffee) beats a side mention
    if (q.dishes.some((d) => hasAny(norm(p.sub), DISHES[d]))) s += 1.5;
    if (!p.coords) s -= 0.4;
    return s;
  };
  return [...pool].sort((a, b) => {
    if (center) {
      const da = a.coords ? km(center, a.coords) : 99;
      const db = b.coords ? km(center, b.coords) : 99;
      if (Math.abs(da - db) > 0.4) return da - db;
    }
    return score(b) - score(a);
  });
}

function attribute(p: Place, ask: NonNullable<Extract["ask"]>, now: IstNow, buddy: string): BotReply {
  const st = openState(p.hours, p.closed, now);
  const base = { cards: [card(p, now)], effects: p.coords ? [{ kind: "focus" as const, placeId: p.id }] : [], query: { ...emptyQuery(), anchor: p.id } };
  switch (ask) {
    case "hours":
      return { ...base, text: `${p.name.en}: ${p.hoursText}.${st ? ` Right now: ${st.label.toLowerCase()}.` : ""}`, chips: ["Something nearby"] };
    case "dress":
    case "fee":
      return { ...base, text: p.notes ? `${p.name.en}: ${p.notes}` : `I don't have that for ${p.name.en} yet, ${buddy}. Check at the gate.`, chips: ["Timings", "Food nearby"] };
    case "order":
      return { ...base, text: p.items?.length ? `At ${p.name.en}, order: ${p.items.join(", ")}.` : `${p.name.en}: ${p.notes ?? p.sub}`, chips: ["Timings", "Something nearby"] };
    case "films":
      return { ...base, text: p.items?.length ? `Shot at ${p.name.en}: ${p.items.join(", ")}.` : `No films listed for ${p.name.en} yet.`, chips: ["More film locations"] };
  }
}

function fallback(v: (typeof V)[Persona], text = ""): BotReply {
  const maybe = nearestNames(text, NAMES, 3).map((id) => places.find((p) => p.id === id)!.name.en);
  if (maybe.length)
    return {
      text: `${v.hmm} Did you mean ${maybe.join(", ")}? Or try a dish ("ghee roast"), a mood ("rainy evening") or a film ("where was Vaali shot").`,
      chips: [...maybe, "Surprise me"].slice(0, 4),
    };
  return {
    text: `${v.hmm} Try a dish ("ghee roast"), a mood ("rainy evening"), a place ("Kapali timings"), a plan ("bore adikudhu") or "surprise me".`,
    chips: STARTER_CHIPS,
  };
}


/* ───────────── Film stars: neighbourhood only, never a street or a pin ───────────── */

const HOME_WORDS = /\b(house|home|veedu|vidu|veetu|residence|address|stays?|lives?|living|bungalow)\b/;

function fanTrail(star: (typeof STARS)[number], text: string, now: IstNow, buddy: string): BotReply {
  const asksHome = HOME_WORDS.test(text);
  const filmSet = new Set(star.films.map((f) => f.toLowerCase()));
  const spots = places.filter(
    (p) => p.category !== "theatre" && p.coords && p.items?.some((it) => filmSet.has(it.toLowerCase())) && !(asksHome && p.id === "boat-club-road"),
  );
  const shotAt = spots.map((p) => `${p.items!.filter((it) => filmSet.has(it.toLowerCase())).join(", ")} at ${p.name.en}`);
  const fdfs = star.fdfs ? places.filter((p) => p.tags?.includes("fdfs")).slice(0, 2) : [];
  const studio = places.filter((p) => p.id === "avm-studios" || (spots.length === 0 && p.id === "mgr-film-city"));
  const picks = [...spots, ...fdfs, ...studio].slice(0, 5);

  const lead = asksHome
    ? star.area
      ? `${star.name} is widely reported to live in ${star.area}. It's a private home, so no street or pin from me, and if you're ever passing by, please don't crowd the gates, ${buddy}. A better fan day:`
      : `${star.name}'s home is private, so I don't share where stars live. A better fan day, ${buddy}:`
    : `${star.name} fan trail, ready ${buddy}!`;
  const shot = shotAt.length ? ` Shot here: ${shotAt.join("; ")}.` : "";
  const theatre = fdfs.length ? ` For the next release, go FDFS at ${fdfs.map((p) => p.name.en).join(" or ")}.` : "";
  const studioLine = !shot && !theatre ? " Start at AVM Studios, where Chennai's studio era began, then MGR Film City in Tharamani." : "";
  const first = picks.find((p) => p.coords);
  return {
    text: `${lead}${shot}${theatre}${studioLine}`,
    cards: picks.map((p) => card(p, now)),
    effects: first ? [{ kind: "focus", placeId: first.id }] : [],
    chips: ["More film locations", "Iconic theatres", "Midnight biryani"],
  };
}

/* ───────────── Day-out planner: ask who → what you're into → when, then plan ───────────── */

const PLAN_WORDS =
  /\b(bored|boring|bore|bore adikudhu|bore adikuthu|bore adikithu|nothing to do|free today|free now|where (do|should|can|shall) (i|we) go|what (to|can|should|shall) (i|we )?do|what to do|plan|outing|hang ?out|day out|time ?pass|timepass|weekend|enga (polam|polaam|pogalam|ponum)|enna (pannalam|panlam)|ideas?|itinerary)\b/;
const AGAIN_WORDS = /\b(another plan|vera plan|different plan|one more plan|shuffle|new plan)\b/;
const VIBE_WORDS = /\b(change the vibe|different vibe|change vibe|vera vibe|something different)\b/;
const VERSION = /\b(friends|family|date|couple|solo) (version|plan)\b/;
const DAY_KNOWN = /\b(today|now|tonight|indru|tomorrow|naalaikku|nalaiku|weekend|sunday|monday|tuesday|wednesday|thursday|friday|saturday)\b/;

export type Interest = "food" | "beach" | "heritage" | "arts" | "cinema" | "outdoors" | "shopping" | "chill" | "mix";
const INTEREST_WORDS: Record<Interest, string[]> = {
  food: ["food crawl", "foodie", "food", "eat", "eating", "snacks", "saapadu"],
  beach: ["beach", "beaches", "sea", "kadal"],
  heritage: ["history", "heritage", "old madras", "temples", "temple", "monuments", "architecture"],
  arts: ["art", "arts", "music", "dance", "culture", "museum", "gallery"],
  cinema: ["movie", "movies", "cinema", "film", "films", "kollywood", "theatre"],
  outdoors: ["outdoors", "outdoor", "nature", "animals", "zoo", "adventure", "surf", "wildlife"],
  shopping: ["shopping", "shop", "market", "markets", "bazaar"],
  chill: ["chill", "relax", "quiet", "peaceful", "cafe", "cafes", "books", "read"],
  mix: ["surprise me", "surprise", "anything", "edhuvanalum", "whatever", "mix", "you decide"],
};
const INTEREST_LABEL: Record<Interest, string> = {
  food: "food crawl", beach: "beach", heritage: "old Madras", arts: "art and music", cinema: "cinema", outdoors: "outdoors", shopping: "shopping", chill: "chill", mix: "a bit of everything",
};
const GROUP_CHIPS = ["With friends", "With family", "Date", "Solo"];
const INTEREST_CHIPS = ["Food crawl", "Beach and chill", "Old Madras history", "Art and music", "Movies and cinema", "Outdoors and animals", "Shopping", "Surprise me"];
const DAY_CHIPS = ["Today", "Tomorrow", "This weekend"];

const NUM: Record<string, number> = { two: 2, three: 3, four: 4, five: 5, six: 6, seven: 7, eight: 8, nine: 9, ten: 10 };
const DAY_WORDS: Record<string, Day> = { sunday: "sun", monday: "mon", tuesday: "tue", wednesday: "wed", thursday: "thu", friday: "fri", saturday: "sat" };
const DAY_LABEL: Record<Day, string> = { sun: "Sunday", mon: "Monday", tue: "Tuesday", wed: "Wednesday", thu: "Thursday", fri: "Friday", sat: "Saturday" };
const GROUP_LABEL: Record<Group, string> = { friends: "your gang", family: "the family", couple: "the two of you", solo: "a solo day" };

function readGroup(text: string): Group | null {
  if (/\b(family|parents|amma|appa|kids|children|grandparents|paati|thatha)\b/.test(text)) return "family";
  if (/\b(couple|date|girlfriend|boyfriend|gf|bf|wife|husband|partner|anniversary)\b/.test(text)) return "couple";
  if (/\b(alone|solo|by myself|just me|myself)\b/.test(text)) return "solo";
  if (/\b(friends|friend|frnds|gang|guys|girls|buddies|college|squad|machis|we are \d+)\b/.test(text)) return "friends";
  return null;
}
function readInterests(text: string): Interest[] {
  return (Object.keys(INTEREST_WORDS) as Interest[]).filter((k) => INTEREST_WORDS[k].some((w) => has(text, w)));
}
function readSize(text: string) {
  const m =
    text.match(/\b(\d{1,2}|two|three|four|five|six|seven|eight|nine|ten)\s+(of us|friends|people|members|pax|guys|girls|frnds)\b/) ??
    text.match(/\bwe are (\d{1,2}|two|three|four|five|six|seven|eight|nine|ten)\b/);
  return m ? Number(m[1]) || NUM[m[1]] : undefined;
}
function readAge(text: string) {
  const m = text.match(/\b(\d{2})\s*(years|yrs|yr|yo|year old|years old|age)\b/) ?? text.match(/\bage (\d{2})\b/);
  return m ? Number(m[1]) : undefined;
}
function readDay(text: string, now: IstNow): { day: Day; isToday: boolean } {
  const idx = DAYS.indexOf(now.day);
  for (const [w, d] of Object.entries(DAY_WORDS)) if (has(text, w)) return { day: d, isToday: d === now.day };
  if (/\b(tomorrow|naalaikku|nalaiku)\b/.test(text)) return { day: DAYS[(idx + 1) % 7], isToday: false };
  if (/\bweekend\b/.test(text)) return now.day === "sat" || now.day === "sun" ? { day: now.day, isToday: true } : { day: "sat", isToday: false };
  return { day: now.day, isToday: true };
}

/* ---- slot building blocks ---- */

type Test = (p: Place) => boolean;
type Slot = { label: string; at: number[]; tests: Test[] };
const tg = (...tags: string[]) => (p: Place) => tags.some((x) => p.tags?.includes(x));
const md = (m: string) => (p: Place) => !!p.moods?.some((x) => x === m);
const sub = (re: RegExp) => (p: Place) => re.test(p.sub);
const eat = (fn: Test) => (p: Place) => p.category === "food" && fn(p);
const go = (fn: Test) => (p: Place) => p.category !== "food" && fn(p);
const all = (...fns: Test[]) => (p: Place) => fns.every((f) => f(p));
const not = (fn: Test) => (p: Place) => !fn(p);

const TIFFIN = eat(all(md("heritage-tiffin"), sub(/tiffin|coffee/i)));
const STREET = eat(all(md("beachside-street"), sub(/stall|snack|street|chaat|burmese|lassi|dosa/i)));
const MESS = eat(all(md("old-school-mess"), not(tg("fine", "date"))));
const LATE = eat(md("midnight-biryani"));

/** Activity tests per interest, by part of day. */
const ACT: Record<Exclude<Interest, "mix" | "food">, { am: Test[]; pm: Test[]; eve: Test[] }> = {
  beach: { am: [go(all(tg("beach"), tg("sunrise")))], pm: [go(tg("beach", "adventure"))], eve: [go(all(tg("beach"), tg("night", "walk"))), STREET] },
  heritage: { am: [go(tg("temple")), go(all(tg("heritage"), tg("walk")))], pm: [go(tg("museum", "history")), go(tg("heritage"))], eve: [go(all(tg("heritage"), tg("walk"))), go(tg("heritage"))] },
  arts: { am: [go(tg("art", "dance", "music"))], pm: [go(tg("art", "museum"))], eve: [go(tg("music", "dance")), go(tg("art"))] },
  cinema: { am: [go((p) => p.category === "movie_spot")], pm: [go((p) => p.category === "movie_spot" || p.id === "mgr-film-city")], eve: [go(all((p) => p.category === "movie_spot", tg("night", "view"))), go((p) => p.category === "movie_spot")] },
  outdoors: { am: [go(tg("wildlife", "adventure")), go(tg("nature"))], pm: [go(tg("wildlife", "nature"))], eve: [go(tg("beach")), go(tg("nature"))] },
  shopping: { am: [go(tg("market", "shopping"))], pm: [go(tg("market", "shopping"))], eve: [go(tg("market", "shopping")), STREET] },
  chill: { am: [go(tg("quiet", "nature"))], pm: [go(tg("library", "quiet")), eat(tg("cafe"))], eve: [eat(tg("cafe")), go(all(tg("beach"), tg("quiet")))] },
};

const MIX: Record<Group, Slot[]> = {
  friends: [
    { label: "Sunrise", at: [390], tests: [go(tg("adventure")), go(all(tg("beach"), tg("sunrise")))] },
    { label: "Breakfast", at: [540], tests: [TIFFIN] },
    { label: "Lunch", at: [780], tests: [MESS] },
    { label: "Afternoon", at: [900], tests: [go(tg("art")), (p) => p.id === "mgr-film-city", go(tg("market"))] },
    { label: "Evening", at: [1050], tests: [STREET, go(all(tg("beach"), tg("night")))] },
    { label: "Night", at: [1260], tests: [(p) => p.category === "theatre" && !!p.tags?.includes("fdfs"), LATE] },
  ],
  family: [
    { label: "Morning", at: [570], tests: [go(tg("wildlife"))] },
    { label: "Lunch", at: [780], tests: [MESS, eat(md("heritage-tiffin"))] },
    { label: "Afternoon", at: [930], tests: [go(all(tg("museum", "kids"), not(tg("wildlife"))))] },
    { label: "Evening", at: [1050], tests: [go(all(tg("beach"), tg("kids"))), go(tg("beach"))] },
    { label: "Dinner", at: [1200], tests: [TIFFIN, eat(tg("sweet"))] },
  ],
  couple: [
    { label: "Breakfast", at: [510], tests: [eat(all(md("filter-coffee-rain"), tg("cafe"))), TIFFIN] },
    { label: "Late morning", at: [690], tests: [go(tg("art")), go(all(tg("nature"), tg("quiet", "date")))] },
    { label: "Afternoon", at: [900], tests: [eat(tg("date", "sweet"))] },
    { label: "Sunset", at: [1050], tests: [go(all(tg("beach", "sunset"), tg("date", "sunset", "view")))] },
    { label: "Dinner", at: [1200], tests: [eat(tg("fine")), eat(tg("date"))] },
  ],
  solo: [
    { label: "Early morning", at: [390], tests: [go(tg("temple")), go(all(tg("heritage"), tg("walk")))] },
    { label: "Breakfast", at: [510], tests: [TIFFIN] },
    { label: "Midday", at: [660], tests: [go(tg("library")), go(tg("quiet"))] },
    { label: "Evening", at: [990], tests: [eat(all(md("filter-coffee-rain"), tg("cafe")))] },
    { label: "Night", at: [1230], tests: [LATE] },
  ],
};

const FOOD_CRAWL: Slot[] = [
  { label: "Breakfast", at: [480], tests: [TIFFIN] },
  { label: "Coffee", at: [630], tests: [eat(all(md("filter-coffee-rain"), sub(/coffee|cafe/i)))] },
  { label: "Lunch", at: [780], tests: [MESS] },
  { label: "Snack", at: [990], tests: [STREET, eat(md("beachside-street"))] },
  { label: "Something sweet", at: [1110], tests: [eat(tg("sweet"))] },
  { label: "Late night", at: [1320], tests: [LATE] },
];

/** Meals wrapped around interest activities, by group. */
function interestSlots(group: Group, interests: Interest[]): Slot[] {
  const acts = interests.filter((i): i is Exclude<Interest, "mix" | "food"> => i !== "mix" && i !== "food");
  const pickTests = (k: number, part: "am" | "pm" | "eve") => {
    const order = [...acts.slice(k % acts.length), ...acts.slice(0, k % acts.length)];
    return order.flatMap((i) => ACT[i][part]);
  };
  const foodie = interests.includes("food");
  const night: Test[] = acts.includes("cinema")
    ? [(p) => p.category === "theatre", LATE]
    : group === "couple"
      ? [eat(tg("fine")), eat(tg("date"))]
      : group === "family"
        ? [TIFFIN, eat(tg("sweet"))]
        : [LATE, STREET];
  return [
    { label: "Morning", at: [420, 600], tests: pickTests(0, "am") },
    { label: group === "couple" ? "Brunch" : "Lunch", at: [780], tests: group === "couple" ? [eat(tg("cafe", "date")), TIFFIN] : foodie ? [MESS, TIFFIN] : [MESS, TIFFIN] },
    { label: "Afternoon", at: [930], tests: pickTests(1, "pm") },
    { label: "Evening", at: [1050], tests: [...pickTests(2, "eve"), ...(foodie ? [STREET] : [])] },
    { label: group === "family" || group === "couple" ? "Dinner" : "Night", at: [1230], tests: night },
  ];
}

function openAt(p: Place, day: Day, minutes: number) {
  const st = openState(p.hours, p.closed, { day, minutes });
  return st ? st.open : !p.closed?.includes(day);
}

const GROUP_BONUS: Record<Group, Test> = {
  friends: tg("adventure", "fdfs", "night"),
  family: tg("kids"),
  couple: tg("date", "sunset", "view", "quiet"),
  solo: tg("quiet", "library", "walk"),
};

function buildPlan(spec: PlanSpec, now: IstNow) {
  let { day, isToday } = spec;
  let slots =
    spec.interests.includes("mix") || !spec.interests.length
      ? MIX[spec.group]
      : spec.interests.every((i) => i === "food")
        ? FOOD_CRAWL
        : interestSlots(spec.group, spec.interests);
  if (spec.group === "family") slots = slots.map((s) => ({ ...s, tests: s.tests.map((t) => all(t, not(tg("adventure")))) }));
  if (isToday) {
    const left = slots.filter((s) => s.at[s.at.length - 1] >= now.minutes - 30);
    if (left.length >= 2) slots = left;
    else {
      day = DAYS[(DAYS.indexOf(day) + 1) % 7];
      isToday = false;
    }
  }
  const used = new Set<string>();
  const skipped = new Set<string>();
  const picks: Array<{ p: Place; label: string; at: number }> = [];
  for (const slot of slots) {
    let chosen: { p: Place; at: number } | undefined;
    outer: for (const test of slot.tests) {
      // only spots with known hours: a plan must be doable at that time
      const matching = places.filter((p) => p.coords && p.hours && test(p) && !used.has(p.id));
      matching.filter((p) => p.closed?.includes(day)).forEach((p) => skipped.add(p.name.en));
      for (const at of slot.at) {
        if (isToday && at < now.minutes - 30) continue;
        const pool = matching.filter((p) => openAt(p, day, at));
        if (!pool.length) continue;
        const prev = picks[picks.length - 1]?.p.coords;
        const score = (p: Place) =>
          bayes(p) +
          (GROUP_BONUS[spec.group](p) ? 0.4 : 0) +
          ((Math.abs(hash(spec.seed + p.id)) % 100) / 100) * 0.9 -
          (prev ? km({ lng: prev[0], lat: prev[1] }, p.coords!) * 0.05 : 0);
        chosen = { p: [...pool].sort((a, b) => score(b) - score(a))[0], at };
        break outer;
      }
    }
    if (chosen) {
      used.add(chosen.p.id);
      picks.push({ p: chosen.p, label: slot.label, at: chosen.at });
    }
  }
  return { picks, day, isToday, skipped: [...skipped].filter((n) => !picks.some((x) => x.p.name.en === n)).slice(0, 3) };
}

function ask(step: PlanDraft["asking"], draft: PlanDraft, v: (typeof V)[Persona], bored: boolean): BotReply {
  const akka = v === V.akka;
  const who = draft.group ? (draft.group === "friends" && draft.size ? `${draft.size} friends` : GROUP_LABEL[draft.group]) : "";
  const when = draft.dayKnown && draft.day ? (draft.isToday ? "today" : DAY_LABEL[draft.day]) : "";
  const got = [who, when].filter(Boolean).join(", ");
  const opener = bored ? (akka ? "Bore adikudha kanna? Vaa, let's fix that. " : "Bore adikudha machi? Vidu, plan pannalam. ") : "";
  const text =
    step === "group"
      ? `${opener}First, who's coming along?`
      : step === "interests"
        ? `${opener}${got ? `Semma, ${got}. ` : ""}What's the vibe? Pick one, or type a couple like "beach and food".`
        : `${got ? `Got it: ${got}${draft.interests?.length ? `, ${draft.interests.map((i) => INTEREST_LABEL[i]).join(" + ")}` : ""}. ` : ""}Last one: when are you going?`;
  return {
    text,
    chips: step === "group" ? GROUP_CHIPS : step === "interests" ? INTEREST_CHIPS : DAY_CHIPS,
    query: { ...emptyQuery(), draft: { ...draft, asking: step } },
  };
}

function next(draft: PlanDraft): PlanDraft["asking"] | null {
  if (!draft.group) return "group";
  if (!draft.interests?.length) return "interests";
  if (!draft.dayKnown) return "day";
  return null;
}

function maybePlan(text: string, ctx: Ctx, now: IstNow, v: (typeof V)[Persona]): BotReply | null {
  const prevPlan = ctx.prev?.plan;
  const prevDraft = ctx.prev?.draft;
  const bored = /\b(bored|boring|bore)\b/.test(text);
  let spec: PlanSpec | null = null;

  // Follow-ups on a finished plan
  if (prevPlan && AGAIN_WORDS.test(text)) spec = { ...prevPlan, seed: prevPlan.seed + 1 };
  const version = text.match(VERSION);
  if (prevPlan && version) spec = { ...prevPlan, group: version[1] === "date" ? "couple" : (version[1] as Group), seed: prevPlan.seed + 1 };
  if (prevPlan && VIBE_WORDS.test(text)) return ask("interests", { ...prevPlan, interests: undefined, dayKnown: true, asking: "interests" }, v, false);

  if (!spec) {
    let draft: PlanDraft;
    if (prevDraft) {
      // Answering one of our questions?
      const g = readGroup(text);
      const ints = readInterests(text);
      const dk = DAY_KNOWN.test(text);
      const size = readSize(text);
      if (!g && !ints.length && !dk && !size) return null; // moved on to something else
      draft = { ...prevDraft, group: g ?? prevDraft.group, size: size ?? prevDraft.size, interests: ints.length ? ints : prevDraft.interests };
      if (dk) Object.assign(draft, readDay(text, now), { dayKnown: true });
    } else {
      if (!PLAN_WORDS.test(text)) return null;
      const e = extract(text);
      // a concrete ask ("where do we go for biryani") is a search, not a plan
      if (e.named.length || e.films.length || e.q.dishes.length) return null;
      const dk = DAY_KNOWN.test(text);
      draft = {
        group: readGroup(text) ?? (readSize(text) ? "friends" : undefined),
        size: readSize(text),
        age: readAge(text),
        interests: readInterests(text),
        dayKnown: dk,
        ...(dk ? readDay(text, now) : {}),
        asking: "group",
      };
    }
    const step = next(draft);
    if (step) return ask(step, draft, v, bored && !prevDraft);
    spec = {
      day: draft.day ?? now.day,
      isToday: draft.isToday ?? true,
      group: draft.group!,
      size: draft.size,
      age: draft.age,
      interests: draft.interests!,
      seed: Math.abs(hash(text + (draft.interests ?? []).join())),
    };
  }

  const plan = buildPlan(spec, now);
  if (!plan.picks.length) return { text: `${v.hmm} Couldn't fit a plan for that. Try another day or vibe?`, chips: ["Change the vibe", ...DAY_CHIPS.slice(0, 2)] };

  const when = plan.isToday ? "Today's" : DAY_LABEL[plan.day];
  const who = spec.group === "friends" && spec.size ? `${spec.size} friends` : GROUP_LABEL[spec.group];
  const vibe = spec.interests.length ? ` · ${spec.interests.map((i) => INTEREST_LABEL[i]).join(" + ")}` : "";
  const young = spec.age && spec.age < 26 && (spec.group === "friends" || spec.group === "solo") ? " Easy on the wallet, big on energy." : "";
  const skip = plan.skipped.length ? ` Skipped ${plan.skipped.join(", ")}: closed that day.` : "";

  return {
    text: `${when} plan for ${who}${vibe}.${young}${skip} Tap any stop to see it on the map.`,
    cards: plan.picks.map(({ p, label, at }) => ({ ...card(p, { day: plan.day, minutes: at }), slot: label, when: { day: plan.day, minutes: at } })),
    effects: [{ kind: "focus", placeId: plan.picks[0].p.id, when: { day: plan.day, minutes: plan.picks[0].at } }],
    chips: ["Another plan", "Change the vibe", spec.group === "family" ? "Friends version" : "Family version"],
    query: { ...emptyQuery(), plan: { ...spec, day: plan.day, isToday: plan.isToday } },
  };
}


/* ───────────── Festivals ───────────── */

function festivalReply(fe: FestivalTheme, now: IstNow, buddy: string): BotReply {
  const moods = MOODS.filter((m) => m.festival === fe.id);
  const seen = new Set<string>();
  const picks = moods
    .flatMap((m) => places.filter((p) => p.coords && m.match(p)).sort((a, b) => bayes(b) - bayes(a)).slice(0, 2))
    .filter((p) => (seen.has(p.id) ? false : (seen.add(p.id), true)))
    .slice(0, 5);
  return {
    text: `${fe.chatIntro} Here's where I'd go, ${buddy}:`,
    cards: picks.map((p) => card(p, now)),
    effects: picks[0] ? [{ kind: "focus", placeId: picks[0].id }] : [],
    chips: [...moods.map((m) => m.en), "Plan a day out"].slice(0, 4),
  };
}


/* ───────────── Input preparation: Tamil script, Tanglish, typo repair ───────────── */

let vocabCache: ReturnType<typeof buildVocab> | null = null;
function vocab() {
  if (vocabCache) return vocabCache;
  const words = new Set<string>();
  const add = (s: string) => norm(s).trim().split(" ").forEach((w) => w && words.add(w));
  NAMES.forEach((n) => add(n.key));
  Object.values(DISHES).flat().forEach(add);
  Object.values(KINDS).forEach((k) => k.words.forEach(add));
  Object.values(AREAS).flat().forEach(add);
  MOODS.forEach((m) => m.words.forEach(add));
  Object.values(FESTIVALS).forEach((fe) => fe.words.forEach(add));
  STARS.forEach((st) => st.aliases.forEach(add));
  FILMS.forEach((fm) => add(fm.key));
  ["biryani", "restaurant", "directions", "temples", "beaches", "churches", "mosques", "theatres", "recommend", "suggest", "surprise", "tiffin", "veg", "vegetarian", "closed", "yesterday", "tomorrow", "compare", "timings", "famous", "popular", "nearest", "nearby"].forEach(add);
  vocabCache = buildVocab(words);
  return vocabCache;
}

/** Raw message → normalised text with Tamil/Tanglish mapped to English and typos repaired. */
function prepare(input: string): string {
  const raw = input.toLowerCase();
  const extra: string[] = [];
  for (const [ta, en] of Object.entries(TAMIL_SCRIPT)) if (raw.includes(ta)) extra.push(en);
  let text = norm(raw + " " + extra.join(" "));
  // Tanglish words → English, appended so the original stays too
  const add: string[] = [];
  for (const tok of text.trim().split(" ")) if (TANGLISH[tok]) add.push(TANGLISH[tok]);
  if (add.length) text = norm(text + " " + add.join(" "));
  const { vocab: v, byFirst } = vocab();
  return ` ${correctTypos(text.trim(), v, byFirst)} `;
}

/* ───────────── Time, day and "top N" parsing ───────────── */

const DAY_NAMES: Record<string, Day> = { sunday: "sun", monday: "mon", tuesday: "tue", wednesday: "wed", thursday: "thu", friday: "fri", saturday: "sat" };

function readLimit(text: string): number | undefined {
  const words: Record<string, number> = { one: 1, two: 2, three: 3, four: 4, five: 5, six: 6, seven: 7, eight: 8, nine: 9, ten: 10 };
  const m = text.match(/\b(?:top|best|first)\s+(\d{1,2}|one|two|three|four|five|six|seven|eight|nine|ten)\b/) ?? text.match(/\b(\d{1,2}|two|three|four|five|six|seven|eight|nine|ten)\s+(?:best|top|good|great)\b/);
  if (!m) return undefined;
  const n = Number(m[1]) || words[m[1]];
  return n && n >= 1 && n <= 12 ? n : undefined;
}

function readWhen(text: string): Query["when"] {
  const t = text.match(/\b(?:at|after|around|by|before|from)\s+(\d{1,2})(?::(\d{2}))?\s*(am|pm)\b/);
  const named = text.match(/\b(?:at|after|around)\s+(noon|midnight)\b/);
  const dayWord = Object.keys(DAY_NAMES).find((w) => has(text, w));
  let minutes: number | undefined;
  if (t) {
    const h = Number(t[1]) % 12;
    minutes = (h + (t[3] === "pm" ? 12 : 0)) * 60 + Number(t[2] ?? 0);
  } else if (named) minutes = named[1] === "noon" ? 720 : 0;
  const dayOk = dayWord && /\b(open|closed|available|serving|timings?)\b/.test(text);
  if (minutes === undefined && !dayOk) return undefined;
  return { day: dayOk ? DAY_NAMES[dayWord!] : undefined, minutes };
}

const fmtMin = (m: number) => {
  const h = Math.floor(m / 60) % 24;
  const mm = m % 60;
  return `${h % 12 || 12}${mm ? `:${String(mm).padStart(2, "0")}` : ""} ${h < 12 ? "AM" : "PM"}`;
};
const DAY_FULL: Record<Day, string> = { sun: "Sunday", mon: "Monday", tue: "Tuesday", wed: "Wednesday", thu: "Thursday", fri: "Friday", sat: "Saturday" };

/* ───────────── Directions, open-at, compare, surprise ───────────── */

const DIRECTIONS = /\b(how (do|can|should) (i|we) (get|reach|go)|how to (get|reach|go)|directions?|route to|way to|navigate to|take me to|go to|reach)\b/;
const COMPARE = /\b(vs|versus|or|better|compare|compared|comparison|difference between|which is)\b/;
const OPEN_Q = /\b(is|are|was|will|does|do)\b.*\b(open|closed|close|available)\b|\bopen (on|at|now|today|tomorrow|till|until)\b|\bclosed (on|today|now)\b|\bwhat time (does|do)\b.*\b(open|close)\b/;
const SURPRISE = /\b(surprise me|surprise|random|you decide|suggest something|dealers choice|pick for me|choose for me|anything is fine)\b/;
const MORE = /^\s*(more|show more|more options|more please|another( one)?|next( one)?|others?|any other(s)?|something else|different (one|place)|one more|more places)\s*$/;

function directionsReply(p: Place, buddy: string): BotReply {
  return {
    text: `Here's the way to ${p.name.en}, ${buddy}. The red Directions button opens Google Maps and routes you from wherever you are.`,
    cards: [card(p, istNow())],
    actions: [{ kind: "link", href: directionsHref(p), label: "Open directions in Google Maps", external: true }],
    effects: p.coords ? [{ kind: "focus", placeId: p.id }] : [],
    chips: ["Timings", "Something nearby"],
    query: { ...emptyQuery(), anchor: p.id },
  };
}

function openAnswer(p: Place, when: Query["when"], now: IstNow, buddy: string): BotReply {
  const day = when?.day ?? now.day;
  const minutes = when?.minutes ?? (when?.day && when.day !== now.day ? 720 : now.minutes);
  const st = openState(p.hours, p.closed, { day, minutes });
  const label = when ? `${when.day ? `on ${DAY_FULL[day]}` : ""}${when.minutes !== undefined ? ` at ${fmtMin(minutes)}` : ""}`.trim() : "right now";
  const text = st
    ? `${p.name.en} is ${st.open ? "open" : "closed"} ${label}${st.open ? "" : ""}. ${st.label}. Usual hours: ${p.hoursText}.`
    : `I don't have fixed hours for ${p.name.en}, ${buddy}: ${p.hoursText}. Check before you go.`;
  return { text, cards: [card(p, { day, minutes })], effects: p.coords ? [{ kind: "focus", placeId: p.id }] : [], chips: ["Timings", "Directions", "Something nearby"], query: { ...emptyQuery(), anchor: p.id } };
}

function compareReply(a: Place, b: Place, now: IstNow, buddy: string): BotReply {
  const line = (p: Place) => {
    const st = openState(p.hours, p.closed, now);
    return `${p.name.en}: ${p.rating ? `★ ${p.rating.toFixed(1)} (${(p.reviews ?? 0).toLocaleString("en-IN")} reviews), ` : ""}${p.hoursText}${st ? `, ${st.label.toLowerCase()} now` : ""}.`;
  };
  const ba = bayes(a);
  const bb = bayes(b);
  const sa = openState(a.hours, a.closed, now)?.open;
  const sb = openState(b.hours, b.closed, now)?.open;
  const bits: string[] = [];
  if (a.rating && b.rating && Math.abs(ba - bb) > 0.03) bits.push(`${ba > bb ? a.name.en : b.name.en} edges it on ratings`);
  if (sa !== undefined && sb !== undefined && sa !== sb) bits.push(`only ${sa ? a.name.en : b.name.en} is open right now`);
  if (a.items?.length && b.items?.length) bits.push(`go to ${a.name.en} for ${a.items[0]}, ${b.name.en} for ${b.items[0]}`);
  return {
    text: `${line(a)} ${line(b)}${bits.length ? ` Verdict, ${buddy}: ${bits.join("; ")}.` : ""}`,
    cards: [card(a, now), card(b, now)],
    effects: a.coords ? [{ kind: "focus", placeId: a.id }] : [],
    chips: ["Timings", "Surprise me"],
  };
}

function surprise(text: string, ctx: Ctx, now: IstNow, v: (typeof V)[Persona]): BotReply {
  const seen = new Set(ctx.prev?.exclude ?? []);
  const pool = places.filter((p) => p.coords && p.hours && !seen.has(p.id));
  const open = pool.filter((p) => openState(p.hours, p.closed, now)?.open);
  const from = open.length ? open : pool.length ? pool : places.filter((p) => p.coords);
  const seed = Math.abs(hash(text + seen.size + now.minutes));
  const pick = [...from].sort((a, b) => bayes(b) + ((Math.abs(hash(String(seed) + b.id)) % 100) / 100) * 1.4 - (bayes(a) + ((Math.abs(hash(String(seed) + a.id)) % 100) / 100) * 1.4))[0];
  const st = openState(pick.hours, pick.closed, now);
  return {
    text: `Surprise, ${v.buddy}! ${pick.name.en} in ${pick.area}${st ? ` (${st.label.toLowerCase()})` : ""}. ${lineFor(pick)}`,
    cards: [card(pick, now)],
    effects: [{ kind: "focus", placeId: pick.id }],
    chips: ["Another surprise", "Directions", "Open now"],
    query: { ...emptyQuery(), anchor: pick.id, exclude: [...seen, pick.id] },
  };
}


/* ───────────── Chain restaurants (OpenStreetMap branches) ───────────── */

const UNMAPPED = [
  { key: "bhavyam", name: "Bhavyam" },
  { key: "kumarakom", name: "Kumarakom" },
];
const chainHit0 = (text: string) => findChains(text);

const CHAIN_WORDS = /\b(branch(es)?|outlets?|locations?|nearest|near|nearby|closest|around|how many|all|where|list)\b/;
const CHAIN_LIST = /\b(chains?|chain restaurants?|popular restaurants?|famous restaurants?|main ?stream|big restaurants?|branded)\b/;

const CHAIN_KEYS = CHAINS.flatMap((c) => [c.name, ...c.aliases].map((a) => ({ c, key: norm(a).trim() }))).filter((k) => k.key.length >= 3);

/** Chains named in the text; ties on the longest alias merge ("pizza" gives Domino's and Pizza Hut). */
function findChains(text: string): Chain[] | null {
  let best = 0;
  let hits: Chain[] = [];
  for (const { c, key } of CHAIN_KEYS) {
    if (!has(text, key)) continue;
    if (key.length > best) {
      best = key.length;
      hits = [c];
    } else if (key.length === best && !hits.includes(c)) hits.push(c);
  }
  return hits.length ? hits : null;
}

function chainReply(hit: Chain[], text: string, ctx: Ctx, now: IstNow, v: (typeof V)[Persona]): BotReply {
  let rest = text;
  for (const { c, key } of CHAIN_KEYS) if (hit.includes(c)) rest = rest.split(" " + key + " ").join(" ");
  const areas = Object.entries(AREAS).filter(([, w]) => hasAny(` ${rest} `, w)).map(([k]) => k);
  const near = /\b(near me|nearby|nearest|closest|around me|close to me)\b/.test(text);
  const ids = new Set(hit.map((c) => c.id));
  const all = chainPlaces.filter((p) => ids.has(p.tags![1]));
  const label = hit.length === 1 ? hit[0].name : hit.map((c) => c.name).join(" and ");
  if (near && !ctx.loc) return { text: `Location kudunga ${v.buddy}, then I'll find the nearest ${label}.`, needLocation: true };

  const inArea = areas.length ? all.filter((p) => areas.some((a) => hasAny(norm(p.area), AREAS[a]))) : [];
  const pool = inArea.length ? inArea : all;
  const center: LatLng | null = ctx.loc ?? null;
  const sorted = [...pool].sort((a, b) => (center ? km(center, a.coords!) - km(center, b.coords!) : a.area.localeCompare(b.area)));
  const top = sorted.slice(0, 4);
  const where = inArea.length ? ` in ${areas.map((a) => a[0].toUpperCase() + a.slice(1)).join(" / ")}` : "";
  const areaNote = areas.length && !inArea.length ? ` None showed up in ${areas.join(", ")}, so here are the others.` : "";
  const mappable = sorted.map((p) => p.id).slice(0, 60);
  const curated = places.find((p) => hit.some((c) => c.aliases.some((al) => norm(p.name.en).includes(norm(al).trim()))) && p.category === "food");
  return {
    text: `${label}: ${sorted.length} ${sorted.length === 1 ? "branch" : "branches"}${where} on my map${center ? ", nearest first" : ""}.${top[0].area === "Chennai" ? "" : ` ${center ? "Closest" : "First"}: ${top[0].area}.`}${areaNote}${curated ? ` My curated pick: ${curated.name.en}.` : ""} Branch lists come from OpenStreetMap, so check before you go.`,
    cards: top.map((p) => card(p, now, center)),
    actions: mappable.length > 1 ? [{ kind: "link", href: mapHref({ show: mappable }), label: `Show all ${mappable.length} on the map` }] : undefined,
    effects: [{ kind: "focus", placeId: top[0].id }],
    chips: [...(center ? [] : [`${hit[0].name.split(" (")[0]} near me`]), "Chain restaurants", "Surprise me"],
  };
}
