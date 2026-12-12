"use client";

import { useLang, type Lang } from "./prefs";

const dict = {
  chennai: { en: "Chennai", ta: "சென்னை" },
  fieldGuide: { en: "Field guide", ta: "நகர வழிகாட்டி" },
  day: { en: "Day", ta: "பகல்" },
  night: { en: "Night", ta: "இரவு" },
  auto: { en: "Auto", ta: "தானியங்கி" },
  home: { en: "Home", ta: "முகப்பு" },
  mustVisit: { en: "Must-visit", ta: "கட்டாயம் பார்க்க" },
  hiddenGems: { en: "Hidden gems", ta: "மறைந்த முத்துக்கள்" },
  food: { en: "Food", ta: "உணவு" },
  culture: { en: "Culture", ta: "கலாச்சாரம்" },
  movies: { en: "Cinema", ta: "சினிமா" },
  chains: { en: "Chains", ta: "பிரபல உணவகங்கள்" },
  mustVisitSub: { en: "Icons of Madras", ta: "மெட்ராஸின் அடையாளங்கள்" },
  hiddenGemsSub: { en: "Where locals go", ta: "உள்ளூர் மக்களின் இடங்கள்" },
  foodSub: { en: "Tiffin to midnight biryani", ta: "டிபன் முதல் நள்ளிரவு பிரியாணி" },
  cultureSub: { en: "Temples, sabhas, art", ta: "கோவில்கள், சபாக்கள், கலை" },
  moviesSub: { en: "Kollywood and old theatres", ta: "கோலிவுட் மற்றும் பழைய திரையரங்குகள்" },
  askAnna: { en: "Ask Anna or Akka", ta: "அண்ணா / அக்காவிடம் கேளுங்கள்" },
  vanakkam: { en: "Vanakkam!", ta: "வணக்கம்!" },
  comingSoon: { en: "This page is being built next.", ta: "இந்த பக்கம் விரைவில் வரும்." },
  backToMap: { en: "Back to map", ta: "வரைபடத்திற்கு திரும்ப" },
  yourLocation: { en: "Near me", ta: "என் அருகில்" },
  explore: { en: "Explore", ta: "ஆராயுங்கள்" },
  all: { en: "All", ta: "அனைத்தும்" },
  mapTitle: { en: "The city chart", ta: "நகர வரைபடம்" },
  mapHint: { en: "Tap a pin, or ask Anna and Akka", ta: "ஒரு குறியைத் தொடுங்கள்" },
  whereTo: { en: "Enga polaam?", ta: "எங்கே போகலாம்?" },
  doorways: { en: "Five doors into the city", ta: "நகரத்திற்கு ஐந்து வாசல்கள்" },
  moodTitle: { en: "What's the mood?", ta: "இன்று என்ன மனநிலை?" },
  moodSub: { en: "Picked for this hour in Chennai. Refresh for new ones.", ta: "இந்த நேரத்திற்கான தேர்வுகள். புதியவற்றுக்கு புதுப்பிக்கவும்." },
  rightNow: { en: "Right now in Chennai", ta: "இப்போது சென்னையில்" },
  viewOnMap: { en: "View on map", ta: "வரைபடத்தில் பார்" },
  openOnMap: { en: "Open on the map", ta: "வரைபடத்தில் திற" },
  openNow: { en: "Open now", ta: "இப்போது திறந்திருக்கும்" },
  nearMe: { en: "Near me", ta: "என் அருகில்" },
  vegOnly: { en: "Veg only", ta: "சைவம் மட்டும்" },
  askThem: { en: "Ask Anna or Akka", ta: "அண்ணா / அக்காவிடம் கேளுங்கள்" },
  directions: { en: "Directions", ta: "வழி" },
  suggestFix: { en: "Something wrong?", ta: "தவறு உள்ளதா?" },
  suggestPlace: { en: "Suggest a place", ta: "இடம் பரிந்துரை" },
  disclaimer: { en: "Timings and ratings are approximate, last checked Nov 2026. Check before you go.", ta: "நேரங்களும் மதிப்பீடுகளும் தோராயமானவை (நவம்பர் 2026). செல்லும் முன் சரிபார்க்கவும்." },
  changeGuide: { en: "Change your guide", ta: "வழிகாட்டியை மாற்று" },
  footerLine: { en: "Printed with filter coffee in Madras.", ta: "மெட்ராஸில் ஃபில்டர் காபியுடன் அச்சிடப்பட்டது." },
} satisfies Record<string, Record<Lang, string>>;

export type DictKey = keyof typeof dict;

export function translate(key: DictKey, lang: Lang) {
  return dict[key][lang];
}

export function useT() {
  const lang = useLang();
  return (key: DictKey) => dict[key][lang];
}
