import { type Place } from "./places";
import type { FestivalId } from "@/lib/festival";

/**
 * Moods tie the home tickets and Anna/Akka together.
 * `hours` = IST hour windows when the mood makes sense (may wrap midnight).
 * `words` = what people type; `match` = which places answer it.
 */
export type Mood = {
  id: string;
  en: string;
  ta: string;
  ink: string;
  hours: Array<[number, number]>;
  words: string[];
  match: (p: Place) => boolean;
  /** festival moods only show while that festival theme is on */
  festival?: FestivalId;
};

const hasTag = (p: Place, ...t: string[]) => t.some((x) => p.tags?.includes(x));
const sub = (p: Place, re: RegExp) => re.test(p.sub);

export const MOODS: Mood[] = [
  { id: "heritage-tiffin", en: "Heritage tiffin", ta: "பாரம்பரிய டிபன்", ink: "#B23A22", hours: [[6, 11], [15, 20]], words: ["tiffin", "breakfast", "idli", "dosa", "pongal", "heritage tiffin"], match: (p) => !!p.moods?.includes("heritage-tiffin") && !sub(p, /fine/i) },
  { id: "filter-coffee-rain", en: "Filter coffee and rain", ta: "மழையும் ஃபில்டர் காபியும்", ink: "#8A4B22", hours: [[6, 21]], words: ["rain", "rainy", "filter coffee", "kaapi", "coffee and rain", "cosy", "cozy"], match: (p) => !!p.moods?.includes("filter-coffee-rain") },
  { id: "old-school-mess", en: "Old-school mess meals", ta: "பழைய மெஸ் சாப்பாடு", ink: "#4E7A2C", hours: [[11, 16], [19, 23]], words: ["mess", "meals", "military hotel", "non veg", "nonveg", "banana leaf", "old school"], match: (p) => !!p.moods?.includes("old-school-mess") },
  { id: "midnight-biryani", en: "Midnight biryani", ta: "நள்ளிரவு பிரியாணி", ink: "#2B3768", hours: [[21, 4]], words: ["midnight", "late night", "latenight", "after midnight", "night food", "hungry at night"], match: (p) => !!p.moods?.includes("midnight-biryani") },
  { id: "beachside-street", en: "Beachside street food", ta: "கடற்கரை தெருவுணவு", ink: "#12706B", hours: [[15, 23]], words: ["street food", "beach snacks", "bajji", "sundal", "chaat", "street"], match: (p) => !!p.moods?.includes("beachside-street") },
  { id: "something-sweet", en: "Something sweet", ta: "இனிப்பு ஏதாவது", ink: "#B3285A", hours: [[10, 23]], words: ["sweet", "dessert", "ice cream", "sugar", "sweets"], match: (p) => hasTag(p, "sweet") },
  { id: "fancy-dinner", en: "Fancy dinner", ta: "சிறப்பு இரவு விருந்து", ink: "#C9972F", hours: [[18, 23]], words: ["fine dining", "fancy", "anniversary", "special dinner", "celebrate", "date night"], match: (p) => hasTag(p, "fine", "date") && p.category === "food" },
  { id: "temple-darshan", en: "Temple darshan", ta: "கோவில் தரிசனம்", ink: "#B3285A", hours: [[5, 12], [16, 21]], words: ["darshan", "temple", "kovil", "pray", "god"], match: (p) => hasTag(p, "temple") },
  { id: "sea-breeze", en: "Sea breeze", ta: "கடல் காற்று", ink: "#12706B", hours: [[5, 9], [16, 21]], words: ["sea breeze", "beach", "sea", "kadal", "sunrise", "sunset"], match: (p) => hasTag(p, "beach") },
  { id: "old-madras-walk", en: "Old Madras walk", ta: "பழைய மெட்ராஸ் நடை", ink: "#B23A22", hours: [[7, 18]], words: ["old madras", "heritage walk", "history", "colonial", "heritage"], match: (p) => hasTag(p, "heritage", "history") && p.category !== "food" },
  { id: "quiet-corner", en: "A quiet corner", ta: "அமைதியான இடம்", ink: "#2B3768", hours: [[8, 18]], words: ["quiet", "peaceful", "calm", "read", "library", "alone"], match: (p) => hasTag(p, "quiet", "library") },
  { id: "wild-side", en: "The wild side", ta: "காட்டுப் பக்கம்", ink: "#4E7A2C", hours: [[9, 16]], words: ["wild side", "zoo", "animals", "wildlife", "safari", "nature", "kids day out"], match: (p) => hasTag(p, "wildlife", "nature") },
  { id: "art-and-music", en: "Art and music", ta: "கலையும் இசையும்", ink: "#B3285A", hours: [[9, 19]], words: ["art", "music", "dance", "gallery", "bharatanatyam", "carnatic", "kutcheri"], match: (p) => hasTag(p, "art", "music", "dance") },
  { id: "first-day-first-show", en: "First day first show", ta: "முதல் நாள் முதல் காட்சி", ink: "#E2A12A", hours: [[9, 2]], words: ["fdfs", "first day first show", "movie", "theatre", "theater", "film tonight"], match: (p) => p.category === "theatre" },
  { id: "film-locations", en: "Famous film locations", ta: "பிரபல படப்பிடிப்பு இடங்கள்", ink: "#E2A12A", hours: [[6, 19]], words: ["shooting spot", "film location", "film locations", "movie location", "movie locations"], match: (p) => p.category === "movie_spot" || !!p.alsoIn?.includes("cinema") && p.category !== "theatre" && !!p.items },
  /* ───── festival moods (shown first while the festival theme is on) ───── */
  { id: "sabha-hopping", festival: "margazhi", en: "Sabha hopping", ta: "சபா சுற்றுலா", ink: "#7A1F4D", hours: [[0, 24]], words: ["sabha hopping", "sabha", "kutcheri", "concert"], match: (p) => hasTag(p, "music", "dance") },
  { id: "margazhi-dawn", festival: "margazhi", en: "Margazhi dawn darshan", ta: "மார்கழி அதிகாலை தரிசனம்", ink: "#B3285A", hours: [[0, 24]], words: ["dawn darshan", "margazhi morning", "bhajan"], match: (p) => hasTag(p, "temple") },
  { id: "kolam-walk", festival: "margazhi", en: "Kolam walk in Mylapore", ta: "மயிலாப்பூர் கோலம் நடை", ink: "#D3921C", hours: [[0, 24]], words: ["kolam walk", "kolam", "rangoli"], match: (p) => p.id === "mylapore-tank" || p.id === "kapaleeshwarar-temple" || (p.area === "Mylapore" && p.category === "food" && !!p.moods?.includes("heritage-tiffin")) },
  { id: "church-trail", festival: "christmas", en: "Church trail", ta: "தேவாலயப் பயணம்", ink: "#8E1B22", hours: [[0, 24]], words: ["church trail", "churches", "church", "mass"], match: (p) => hasTag(p, "church") },
  { id: "plum-cake-run", festival: "christmas", en: "Plum cake run", ta: "பிளம் கேக் தேடல்", ink: "#2F6B45", hours: [[0, 24]], words: ["plum cake", "cake", "bakery", "bakeries"], match: (p) => p.category === "food" && (hasTag(p, "bakery") || /plum cake/i.test((p.items ?? []).join(" "))) },
  { id: "countdown-by-the-sea", festival: "newyear", en: "Countdown by the sea", ta: "கடற்கரை கவுண்ட்டவுன்", ink: "#1B2147", hours: [[0, 24]], words: ["countdown", "beach countdown", "new year beach"], match: (p) => hasTag(p, "beach") && hasTag(p, "night") },
  { id: "first-show", festival: "newyear", en: "First show of the year", ta: "ஆண்டின் முதல் படம்", ink: "#C9972F", hours: [[0, 24]], words: ["first show", "movie on new year"], match: (p) => p.category === "theatre" },
  { id: "pongalo-pongal", festival: "pongal", en: "Pongalo pongal", ta: "பொங்கலோ பொங்கல்", ink: "#2F6B2A", hours: [[0, 24]], words: ["pongalo pongal", "sweet pongal", "sakkarai pongal", "ven pongal"], match: (p) => p.category === "food" && /pongal/i.test((p.items ?? []).join(" ")) },
  { id: "village-heritage", festival: "pongal", en: "Village heritage day", ta: "கிராமப் பாரம்பரிய நாள்", ink: "#B23A22", hours: [[0, 24]], words: ["village heritage", "village", "harvest"], match: (p) => p.id === "dakshinachitra" || p.id === "cholamandal" || p.id === "kalakshetra" },
  { id: "kaanum-pongal-outing", festival: "pongal", en: "Kaanum Pongal outing", ta: "காணும் பொங்கல் சுற்றுலா", ink: "#12706B", hours: [[0, 24]], words: ["kaanum pongal outing", "family outing"], match: (p) => hasTag(p, "beach", "wildlife", "nature") && p.category !== "food" },
];

export const moodById = (id: string) => MOODS.find((m) => m.id === id);
