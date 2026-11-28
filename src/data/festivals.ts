import type { FestivalId, Phase } from "@/lib/festival";

type Bi = { en: string; ta: string };

export type FestivalTheme = {
  id: FestivalId;
  name: Bi;
  /** banner headline per phase */
  headline: Record<Phase, Bi>;
  /** one-line banner subtitle */
  line: Bi;
  /** what the banner button asks Anna/Akka */
  ask: string;
  askLabel: Bi;
  /** script word on the intro / page heroes */
  greeting: string;
  /** what Anna/Akka say in their speech bubble */
  mascot: Bi;
  /** chat: how to talk about it, and words that mean "this festival" */
  chatIntro: string;
  words: string[];
  /** banner ink pair (fixed, printed) */
  ink: { bg: string; fg: string; accent: string };
};

export const FESTIVALS: Record<FestivalId, FestivalTheme> = {
  margazhi: {
    id: "margazhi",
    name: { en: "Margazhi", ta: "மார்கழி" },
    headline: {
      soon: { en: "Margazhi is almost here", ta: "மார்கழி வருகிறது" },
      on: { en: "It's Margazhi season", ta: "மார்கழி மாதம்" },
      after: { en: "Margazhi, the last notes", ta: "மார்கழி நிறைவு" },
    },
    line: {
      en: "Music season in Madras: sabha kutcheris, dawn kolams on Mylapore streets, temple bells before sunrise.",
      ta: "சென்னையின் இசைக் காலம்: சபா கச்சேரிகள், அதிகாலைக் கோலங்கள், கோவில் மணியோசை.",
    },
    ask: "Margazhi season",
    askLabel: { en: "Plan a Margazhi day", ta: "மார்கழி நாள் திட்டம்" },
    greeting: "margazhi vandhachu",
    mascot: { en: "Margazhi vandhachu! Sabha hopping or a dawn temple visit?", ta: "மார்கழி வந்தாச்சு! சபாவா, அதிகாலைக் கோவிலா?" },
    chatIntro:
      "Margazhi is Chennai's music and dance season, mid-December to mid-January: sabha concerts, dawn kolams on Mylapore streets and temple bhajans before sunrise. Check each sabha's schedule for kutcheri timings.",
    words: ["margazhi", "marghazhi", "music season", "december season", "sabha season"],
    ink: { bg: "#7A1F4D", fg: "#FBEFD9", accent: "#F2B630" },
  },
  christmas: {
    id: "christmas",
    name: { en: "Christmas", ta: "கிறிஸ்துமஸ்" },
    headline: {
      soon: { en: "Christmas is coming", ta: "கிறிஸ்துமஸ் வருகிறது" },
      on: { en: "Merry Christmas, Chennai", ta: "இனிய கிறிஸ்துமஸ் வாழ்த்துகள்" },
      after: { en: "Still Christmassy", ta: "கிறிஸ்துமஸ் கொண்டாட்டம் தொடர்கிறது" },
    },
    line: {
      en: "Star lanterns on balconies, plum cake from old bakeries, and the city's historic churches lit up.",
      ta: "பால்கனிகளில் நட்சத்திர விளக்குகள், பழைய பேக்கரிகளின் பிளம் கேக், ஒளிரும் தேவாலயங்கள்.",
    },
    ask: "Christmas in Chennai",
    askLabel: { en: "Plan a Christmas outing", ta: "கிறிஸ்துமஸ் பயணத் திட்டம்" },
    greeting: "merry christmas",
    mascot: { en: "Merry Christmas! Plum cake saaptiya? Church trail ready.", ta: "இனிய கிறிஸ்துமஸ்! பிளம் கேக் சாப்பிட்டீங்களா?" },
    chatIntro:
      "Christmas in Chennai means star lanterns on balconies, plum cake from old bakeries and services at the city's historic churches. Check church service timings before you go.",
    words: ["christmas", "xmas", "x mas", "christmas eve", "midnight mass", "santa"],
    ink: { bg: "#8E1B22", fg: "#FBEFD9", accent: "#E8C066" },
  },
  newyear: {
    id: "newyear",
    name: { en: "New Year", ta: "புத்தாண்டு" },
    headline: {
      soon: { en: "New Year's Eve is coming", ta: "புத்தாண்டு வருகிறது" },
      on: { en: "Happy New Year, Chennai", ta: "இனிய புத்தாண்டு வாழ்த்துகள்" },
      after: { en: "Fresh year, fresh plans", ta: "புதிய ஆண்டு, புதிய திட்டங்கள்" },
    },
    line: {
      en: "Countdown by the sea, late-night biryani after, and the first show of the year.",
      ta: "கடற்கரையில் கவுண்ட்டவுன், நள்ளிரவு பிரியாணி, ஆண்டின் முதல் படம்.",
    },
    ask: "New Year's Eve",
    askLabel: { en: "Plan New Year's Eve", ta: "புத்தாண்டு இரவுத் திட்டம்" },
    greeting: "happy new year",
    mascot: { en: "Happy New Year machi! Beach countdown, then biryani?", ta: "இனிய புத்தாண்டு! கடற்கரை கவுண்ட்டவுன்?" },
    chatIntro:
      "New Year's Eve here means beaches, late-night food and the first show of the year. The beaches get very crowded, so plan your ride back.",
    words: ["new year", "newyear", "new years eve", "nye", "december 31", "dec 31"],
    ink: { bg: "#1B2147", fg: "#FBEFD9", accent: "#E8C066" },
  },
  pongal: {
    id: "pongal",
    name: { en: "Pongal", ta: "பொங்கல்" },
    headline: {
      soon: { en: "Pongal is coming", ta: "பொங்கல் வருகிறது" },
      on: { en: "Pongalo Pongal!", ta: "பொங்கலோ பொங்கல்!" },
      after: { en: "Pongal, still sweet", ta: "பொங்கல் இனிமை தொடர்கிறது" },
    },
    line: {
      en: "Tamil Nadu's harvest festival: Bhogi, Thai Pongal, Mattu Pongal and Kaanum Pongal, with kolams, sugarcane and sweet pongal.",
      ta: "தமிழர் அறுவடைத் திருநாள்: போகி, தைப்பொங்கல், மாட்டுப் பொங்கல், காணும் பொங்கல்.",
    },
    ask: "Pongal in Chennai",
    askLabel: { en: "Plan a Pongal day", ta: "பொங்கல் நாள் திட்டம்" },
    greeting: "pongalo pongal",
    mascot: { en: "Pongalo Pongal! Sakkarai pongal ready-aa?", ta: "பொங்கலோ பொங்கல்! சர்க்கரைப் பொங்கல் தயாரா?" },
    chatIntro:
      "Pongal is Tamil Nadu's harvest festival: Bhogi, Thai Pongal, Mattu Pongal and Kaanum Pongal, with kolams, sugarcane and sweet pongal. Kaanum Pongal is when families head out, so beaches get very busy.",
    words: ["pongal in chennai", "pongal festival", "pongal holiday", "pongal holidays", "pongal day", "pongal plan", "happy pongal", "bhogi", "boghi", "thai pongal", "mattu pongal", "kaanum pongal", "sankranti", "harvest festival"],
    ink: { bg: "#2F6B2A", fg: "#FBEFD9", accent: "#F2B630" },
  },
};
