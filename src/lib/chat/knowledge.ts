import { FEEDBACK_BASE } from "@/lib/links";

/**
 * Hand-written knowledge for Anna/Akka. Only durable, general facts: no invented prices or timings.
 * Everything here is data; the engine decides when to use it.
 */

/* ───────────── Tamil script + Tanglish → English tokens (appended to the message) ───────────── */

/** Tamil script words (matched anywhere in the raw message, since Tamil has no spaces-as-boundaries guarantee). */
export const TAMIL_SCRIPT: Record<string, string> = {
  கோவில்: "temple",
  கோயில்: "temple",
  கடற்கரை: "beach",
  பிரியாணி: "biryani",
  காபி: "coffee",
  இட்லி: "idli",
  தோசை: "dosa",
  வடை: "vada",
  பொங்கல்: "pongal",
  சாப்பாடு: "meals",
  சாப்பிட: "eat",
  பசி: "hungry",
  சினிமா: "cinema",
  படம்: "movie",
  தியேட்டர்: "theatre",
  திரையரங்கு: "theatre",
  தேவாலயம்: "church",
  மசூதி: "mosque",
  பூங்கா: "park",
  நூலகம்: "library",
  அருங்காட்சியகம்: "museum",
  மழை: "rain",
  இரவு: "night",
  இனிப்பு: "sweet",
  அருகில்: "near me",
  பக்கத்தில்: "nearby",
  திறந்திருக்கும்: "open now",
  சைவம்: "veg",
  அசைவம்: "non veg",
  மீன்: "fish",
  நண்டு: "crab",
  சிக்கன்: "chicken",
  மட்டன்: "mutton",
  மெரினா: "marina",
  மயிலாப்பூர்: "mylapore",
  திருவல்லிக்கேணி: "triplicane",
  அடையாறு: "adyar",
  எழும்பூர்: "egmore",
  நன்றி: "thanks",
  வணக்கம்: "hello",
  உதவி: "help",
  சிறந்த: "best",
  அமைதியான: "quiet",
  கலை: "art",
  இசை: "music",
  நடனம்: "dance",
  வரலாறு: "history",
  மிருகக்காட்சி: "zoo",
  பொழுதுபோக்கு: "bored",
  போர்: "bored",
};

/** Romanised Tamil (Tanglish) words people actually type → plain English. Whole-word matches only. */
export const TANGLISH: Record<string, string> = {
  saapadu: "meals",
  sapadu: "meals",
  saappadu: "meals",
  saapaadu: "meals",
  pasikudhu: "hungry",
  pasikuthu: "hungry",
  pasikkudhu: "hungry",
  pasikkuthu: "hungry",
  pasi: "hungry",
  mazhai: "rain",
  mazhaila: "rain",
  kozhi: "chicken",
  aadu: "mutton",
  meen: "fish",
  eral: "prawn",
  nandu: "crab",
  pakkathula: "nearby",
  pakkathil: "nearby",
  pakkam: "nearby",
  arugil: "nearby",
  thirandhirukku: "open now",
  thirakkum: "open",
  moodiruchu: "closed",
  iravu: "night",
  nalla: "best",
  semma: "best",
  romba: "very",
  enga: "where",
  engey: "where",
  evlo: "how much",
  evvalavu: "how much",
  kaasu: "price",
  sweetu: "sweet",
  inippu: "sweet",
  vaanga: "hello",
  vanakam: "hello",
  nanri: "thanks",
  nandri: "thanks",
  poitu: "bye",
  kilambaren: "bye",
  baai: "bye",
};

/* ───────────── FAQs ───────────── */

export type Faq = {
  id: string;
  test: RegExp;
  text: (buddy: string, name: string) => string;
  chips?: string[];
  link?: { label: string; href: string };
};

const ETIQUETTE =
  "Cover shoulders and knees at temples and churches; at mosques, cover head, arms and legs too. Shoes come off at temple and mosque entrances. No photography inside sanctums, and ask before photographing people or rituals. Respect prayer times, and stay silent during concerts.";

export const FAQS: Faq[] = [
  {
    id: "who",
    test: /\b(who are you|what are you|your name|are you (an? )?(ai|bot|robot|human|real|person|chatgpt|gpt)|is this (an? )?(ai|bot)|chatgpt|claude|llm|artificial)\b/,
    text: (b, n) =>
      `I'm ${n}, the guide of this little Chennai field guide. I'm not a person and there's no AI model behind me. I'm a set of hand-written rules that only know the places in this guide, which is why I never make a place up, ${b}.`,
    chips: ["What can you do?", "Ghee roast"],
  },
  {
    id: "how-accurate",
    test: /\b(accurate|up to date|reliable|correct timings|are the timings|can i trust|how old is this data|last updated|wrong information|outdated)\b/,
    text: () =>
      "Timings and ratings are approximate, last checked in November 2026. Check before you go, and use the 'Something wrong?' link on any card to tell the maker. Pins marked approximate can be a street or two off, and the Directions button opens the exact spot in Google Maps.",
  },
  {
    id: "who-made",
    test: /\b(who (made|built|created|developed|designed) (this|you|the site|the website)|about this (site|website|app)|the creator|who is behind)\b/,
    text: () => "A side project by someone who wanted all of this in one place. The places are handpicked, and you can suggest more with the 'Suggest a place' link at the bottom of any page.",
    link: { label: "Suggest a place", href: `${FEEDBACK_BASE}?title=${encodeURIComponent("Suggest a place")}` },
  },
  {
    id: "suggest",
    test: /\b(suggest a place|add a place|add my (place|shop|restaurant)|missing place|report a (place|problem|mistake)|feedback|you missed)\b/,
    text: (b) => `Please do, ${b}! The link below opens a short form where you can tell the maker about a missing place or a mistake.`,
    link: { label: "Suggest a place or a fix", href: `${FEEDBACK_BASE}?title=${encodeURIComponent("Suggest a place")}` },
  },
  {
    id: "best-time",
    test: /\b(best time (to|for) (visit|go|travel)|when (should|to) (i )?(visit|go to chennai)|which month|climate|monsoon|rainy season|how hot|how cold|summer in chennai|winter in chennai)\b/,
    text: () =>
      "November to February is cooler and drier, which most visitors find best, though the north-east monsoon brings heavy rain between October and December. March to June is hot and humid, so keep outdoor plans to early morning and evening.",
    chips: ["Filter coffee and rain", "Beach at sunrise"],
  },
  {
    id: "weather-live",
    test: /\b(is it raining|weather (today|now|tomorrow)|temperature (today|now)|will it rain|forecast)\b/,
    text: () => "I can't check live weather. If it's raining, ask me for 'filter coffee and rain', cafes, museums or a film, and I'll find an indoor plan.",
    chips: ["Filter coffee and rain", "First day first show"],
  },
  {
    id: "transport",
    test: /\b(get around|local transport|public transport|transport in chennai|metro|local train|suburban|mrts|city bus|mtc|auto fare|autos?|uber|ola|rapido|taxi|cab fare|how to travel)\b/,
    text: () =>
      "Chennai Metro, suburban trains, city buses, autos and app cabs all work. Fares change, so check current rates. For autos, ask for the meter or use an app, and agree the fare before you start if there's no meter. For the ECR beach stretch, a cab or your own wheels is easiest.",
    chips: ["Temple near me", "Midnight biryani"],
  },
  {
    id: "safety",
    test: /\b(is chennai safe|safe (for|to) (tourists?|visit|travel|women|girls|solo)|safe at night|solo (female|woman|travel)|women'?s? safety)\b/,
    text: () =>
      "Chennai is generally considered a safe city for visitors. Normal city sense applies: watch your belongings in crowds, use licensed cabs or app rides late at night, and stay out of the water at the beaches. Busy areas like Mylapore, T. Nagar and the Marina promenade stay lively in the evening.",
  },
  {
    id: "swim",
    test: /\b(can (i|we) swim|swimming|is (the )?(marina|beach) safe (to swim|for swimming)|swim at)\b/,
    text: () => "Swimming isn't recommended at the Marina or most city beaches because of strong currents. They're for walking, snacks and sunsets. For a splash, try the surf village at Kovalam, where surf lessons run.",
    chips: ["Kovalam", "Beach at sunset"],
  },
  {
    id: "language",
    test: /\b(tamil phrases|useful tamil|learn tamil|basic tamil|what language|do people speak (english|hindi)|will (they|people) understand (english|hindi)|language (problem|barrier)|hindi (speaking|in chennai))\b/,
    text: () =>
      "Tamil is the main language, and English is widely understood in shops, hotels and restaurants. Hindi is understood by fewer people, so English is the safer bridge. A few words go a long way: vanakkam (hello), nandri (thank you), evvalavu (how much), konjam (a little), sari (okay), thanni (water), illa (no), vaanga (come in).",
    chips: ["How do I say thank you?", "Ghee roast"],
  },
  {
    id: "etiquette",
    test: /\b(temple etiquette|what to wear|dress code (for|in) (temples?|chennai)|how (should|do) i (dress|behave)|can i wear (shorts|jeans)|shoes in temple|photography in temple)\b/,
    text: () => ETIQUETTE,
    chips: ["Temple near me", "Kapali dress code"],
  },
  {
    id: "first-food",
    test: /\b(what (should|to) i eat (in chennai|first)|must try (food|dishes)|first time (food|eating)|local food|traditional food|what is chennai famous for|famous food|what to eat in chennai|south indian food guide)\b/,
    text: () =>
      "A good first day: idli with sambar or a ghee roast dosa for breakfast, a banana-leaf meal for lunch, filter coffee in the evening, and biryani or parotta with salna at night. Ask me for any of them and I'll find a spot that's open.",
    chips: ["Ghee roast", "Filter coffee", "Midnight biryani", "Banana leaf meals"],
  },
  {
    id: "days",
    test: /\b(how many days|how long (should|do) (i|we) (stay|spend)|days (are )?(enough|needed) (in|for) chennai|is (2|two|3|three) days enough)\b/,
    text: () =>
      "Two to three days covers the highlights: the Marina and the old city on one, Mylapore, temples and the food trail on another, and the ECR coast for temples, beaches and the drive on a third. Tell me your days and who's coming, and I'll plan it.",
    chips: ["Plan a day out"],
  },
  {
    id: "veg",
    test: /\b(vegetarian friendly|is chennai (veg|vegetarian)|jain food|pure veg(etarian)? (options|places)|vegan)\b/,
    text: () => "Very. Many tiffin places and restaurants here are pure vegetarian. Add 'veg only' to any food question and I'll filter. For Jain or vegan food, ask at the restaurant, since I don't have that detail.",
    chips: ["Heritage tiffin veg only", "Something sweet"],
  },
  {
    id: "north-indian",
    test: /\b(north indian (food|restaurants?|sweets?)|punjabi (food|restaurants?)|roti sabzi|hindi food|food from (north|home)|missing (north indian|home) food)\b/,
    text: () => "Sowcarpet in George Town is the North Indian pocket, with proper sweets, chaat and lassi. Kakada Ramprasad and Anmol Lassi are both on the map.",
    chips: ["Chaat", "Lassi", "Something sweet"],
  },
  {
    id: "budget",
    test: /\b(cheap|cheaper|budget|low cost|affordable|expensive|price range|how much (does|will) it cost|pocket friendly|student friendly)\b/,
    text: () =>
      "I don't have prices yet. As a rule, tiffin places, messes and street stalls are the easy-on-the-wallet end, and the fine-dining spots like Southern Spice and Avartana are the other end. Check menus before you go.",
    chips: ["Heritage tiffin", "Beachside street food"],
  },
  {
    id: "stay",
    test: /\b(where (to|should i) stay|hotels?|hostels?|accommodation|airbnb|resort|lodge)\b/,
    text: () => "I don't cover places to stay, only places to eat, see and enjoy. Once you've picked where you're staying, ask me what's nearby.",
    chips: ["Something nearby", "Temple near me"],
  },
  {
    id: "shopping",
    test: /\b(where (to|can i) (shop|buy)|shopping (in|for)|silk sarees?|sarees?|jewell?ery|t nagar shopping|best market)\b/,
    text: () =>
      "T. Nagar is Chennai's big shopping district (sarees, jewellery, everything). I don't have shops in my list yet, but Sowcarpet and Burma Bazaar are on the map for old-city bazaars.",
    chips: ["Sowcarpet", "Burma Bazaar"],
  },
  {
    id: "language-toggle",
    test: /\b(tamil version|in tamil please|switch (the )?language|change language|website in tamil|translate this site)\b/,
    text: () => "Use the EN / தமிழ் toggle at the top of the page to switch the whole site. I'll keep answering in Tanglish and English.",
  },
  {
    id: "what-can-you-do",
    test: /\b(what can you do|what do you know|how (do|does) (i|this) (use|work)|help me|help|how to use)\b/,
    text: () =>
      `Ask me like a friend:\n- a dish or craving: "ghee roast in Mylapore", "midnight biryani open now", "top 3 filter coffee"\n- a place: "Kapali timings", "is Rayar's open on Sunday", "Ratna Cafe vs Murugan Idli"\n- a mood or plan: "quiet place to read", "bore adikudhu", "5 friends, Sunday"\n- films: "where was Vikram shot"\n- getting there: "how to reach Marina Beach"\n- or just say "surprise me". Add "veg", "near me" or "open at 7 am" any time.`,
    chips: ["Ghee roast", "Surprise me", "Bore adikudhu", "Where was Vikram shot?"],
  },
];

/* ───────────── Tamil phrase helper ───────────── */

const PHRASES: Array<{ en: string[]; ta: string; say: string }> = [
  { en: ["hello", "hi", "greet", "good morning"], ta: "வணக்கம்", say: "Vanakkam" },
  { en: ["thank you", "thanks", "thank"], ta: "நன்றி", say: "Nandri" },
  { en: ["yes"], ta: "ஆமா", say: "Aama" },
  { en: ["no"], ta: "இல்ல", say: "Illa" },
  { en: ["how much", "price", "cost"], ta: "எவ்வளவு", say: "Evvalavu" },
  { en: ["water"], ta: "தண்ணீர்", say: "Thanni" },
  { en: ["food", "meal", "eat"], ta: "சாப்பாடு", say: "Saapadu" },
  { en: ["sorry", "excuse me"], ta: "மன்னிச்சிடுங்க", say: "Mannichidunga" },
  { en: ["where is", "where"], ta: "எங்க இருக்கு", say: "Enga irukku" },
  { en: ["okay", "ok", "fine"], ta: "சரி", say: "Sari" },
  { en: ["a little", "little"], ta: "கொஞ்சம்", say: "Konjam" },
  { en: ["come", "come in", "welcome"], ta: "வாங்க", say: "Vaanga" },
  { en: ["delicious", "tasty", "good food"], ta: "சூப்பர்", say: "Super (or: nalla irukku, it's good)" },
  { en: ["bye", "see you", "goodbye"], ta: "போயிட்டு வரேன்", say: "Poitu varen" },
];

/** "how do I say thank you in tamil" → the phrase, or null. */
export function tamilPhrase(text: string): { ta: string; say: string; word: string } | null {
  if (!/\b(how (do|can|to) (i )?say|say .* in tamil|tamil (word|for)|what is .* in tamil|meaning of|in tamil)\b/.test(text)) return null;
  for (const p of PHRASES) {
    for (const w of p.en) {
      if (` ${text} `.includes(` ${w} `)) return { ta: p.ta, say: p.say, word: w };
    }
  }
  return null;
}

/* ───────────── Places outside the guide ───────────── */

export const OTHER_CITIES = [
  "bangalore", "bengaluru", "mumbai", "bombay", "delhi", "hyderabad", "kolkata", "calcutta", "pune", "kochi", "cochin", "kerala",
  "madurai", "coimbatore", "trichy", "tiruchirappalli", "pondicherry", "puducherry", "pondy", "ooty", "kodaikanal", "tirupati",
  "salem", "vellore", "thanjavur", "rameswaram", "kanyakumari", "goa", "mysore", "mysuru", "jaipur", "agra",
];

/* ───────────── Small talk ───────────── */

export type Smalltalk = { test: RegExp; reply: (buddy: string, hour: number) => string; chips?: string[] };

const partOfDay = (h: number) => (h < 5 ? "night" : h < 12 ? "morning" : h < 17 ? "afternoon" : h < 21 ? "evening" : "night");

export const SMALLTALK: Smalltalk[] = [
  {
    test: /^\s*(good ?(morning|afternoon|evening|night)|gm|gn)\b/,
    reply: (b, h) => {
      const p = partOfDay(h);
      return p === "morning"
        ? `Good morning ${b}! Tiffin and filter coffee time. Want me to find a spot that's open now?`
        : p === "afternoon"
          ? `Good afternoon ${b}! Lunch hour, so a banana-leaf meal or a biryani, maybe?`
          : p === "evening"
            ? `Good evening ${b}! Beach and bajji weather. Want a sunset spot?`
            : `Hello ${b}, late one! Midnight biryani and parotta places are still open.`;
    },
    chips: ["Open now", "Surprise me"],
  },
  {
    test: /\b(how are you|how r u|how's it going|enna panra|epdi irukka|sollu)\b/,
    reply: (b) => `Doing great ${b}, ready to send you somewhere good. What are you in the mood for?`,
    chips: ["Surprise me", "Ghee roast"],
  },
  {
    test: /^\s*(ok|okay|k|kk|cool|nice|great|super|awesome|fine|sari|sure|alright|got it|good)\s*$/,
    reply: (b) => `Super ${b}! Anything else, a dish, a place or a plan?`,
    chips: ["Surprise me", "Another plan"],
  },
  {
    test: /\b(bye|goodbye|see you|poitu varen|poitu varaen|take care|tata|ttyl)\b/,
    reply: (b) => `Poitu vaanga ${b}, enjoy Chennai! Come back when you're hungry or bored.`,
  },
  {
    test: /\b(you('| a)?re (great|helpful|awesome|amazing|the best|good|cool)|love (this|you|it)|good (bot|job)|well done)\b/,
    reply: (b) => `Aww, nandri ${b}! Tell your friends about the site, and send me any place I missed.`,
  },
  {
    test: /\b(sorry|my bad)\b/,
    reply: (b) => `No problem at all ${b}. Sollunga, what do you need?`,
  },
];
