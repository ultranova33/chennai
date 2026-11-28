"use client";

import { useEffect, useRef } from "react";
import { Akka, Anna } from "./art/Mascots";
import { setPersona, useMascot, type Persona } from "@/lib/mascot";
import { useLang } from "@/lib/prefs";

const GUIDES: { id: Persona; name: { en: string; ta: string }; field: string; line: { en: string; ta: string } }[] = [
  {
    id: "anna",
    name: { en: "Anna", ta: "அண்ணா" },
    field: "#2B3768",
    line: { en: "Calls you machi. Late-night biryani runs, messes and old theatres.", ta: "உங்களை மச்சி என்று அழைப்பார். நள்ளிரவு பிரியாணி, மெஸ், பழைய திரையரங்குகள்." },
  },
  {
    id: "akka",
    name: { en: "Akka", ta: "அக்கா" },
    field: "#A3224E",
    line: { en: "Calls you kanna. Temple streets, tiffin spots and the quiet corners.", ta: "உங்களை கண்ணா என்று அழைப்பார். கோவில் தெருக்கள், டிபன், அமைதியான இடங்கள்." },
  },
];

/** "Who should show you around?" Shown after the auto-rickshaw intro on every page load; last pick is focused first. */
export default function GuideChooser() {
  const { chooser, persona, chosen } = useMascot();
  const lang = useLang();
  const first = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    if (!chooser) return;
    first.current?.focus();
    // Escape keeps the current guide (Akka by default) and moves on
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setPersona(persona);
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [chooser, persona]);

  if (!chooser) return null;

  return (
    <div className="fixed inset-0 z-[90] flex items-center justify-center p-4 bg-[rgba(46,29,16,0.45)]">
      <section
        role="dialog"
        aria-modal="true"
        aria-labelledby="chooser-title"
        className="bubble-in w-full max-w-2xl bg-paper-3 border-[1.5px] border-ink rounded-3xl shadow-[6px_6px_0_var(--ink)] p-5 md:p-8 max-h-[92dvh] overflow-y-auto"
      >
        <p className="font-script text-brick text-2xl md:text-3xl leading-none">vanakkam!</p>
        <h2 id="chooser-title" className="font-display font-extrabold uppercase text-[2rem] md:text-[2.6rem] tracking-[0.04em] leading-[0.95] mt-1">
          {lang === "ta" ? "யார் உங்களுக்கு ஊரைச் சுற்றிக் காட்டட்டும்?" : "Who should show you around?"}
        </h2>
        <p className="text-ink-soft text-[15px] mt-2">
          {lang === "ta" ? "இருவருக்கும் எல்லா இடமும் தெரியும். உங்களுக்கு யாருடன் பேசப் பிடிக்கும்?" : "Both know every spot in the city. Pick who you'd rather talk to."}
        </p>

        <div className="grid grid-cols-2 gap-3 md:gap-5 mt-5">
          {GUIDES.map((g) => {
            const Figure = g.id === "anna" ? Anna : Akka;
            return (
              <button
                key={g.id}
                ref={g.id === persona ? first : undefined}
                type="button"
                onClick={() => setPersona(g.id)}
                className="group text-left rounded-2xl overflow-hidden border-[1.5px] border-ink cursor-pointer transition hover:-translate-y-1 hover:shadow-[4px_4px_0_var(--ink)] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-brick"
                style={{ background: g.field, color: "#F6ECD6" }}
              >
                <span className="flex justify-center pt-4 pb-2 bg-[radial-gradient(circle_at_50%_60%,rgba(255,248,230,0.22),transparent_65%)]">
                  <Figure wave className="h-40 md:h-52 w-auto transition-transform duration-300 group-hover:scale-[1.04]" />
                </span>
                <span className="block px-4 pb-4">
                  <span className="block font-display font-extrabold uppercase text-2xl md:text-3xl tracking-[0.06em] leading-none">
                    {g.name[lang]}
                  </span>
                  <span className="block text-[13px] md:text-[14px] leading-snug mt-1.5 opacity-90">{g.line[lang]}</span>
                  <span className="inline-block mt-3 rounded-full bg-[#F6ECD6] text-[#2E1D10] px-3.5 py-1.5 font-display font-extrabold uppercase tracking-[0.12em] text-[13px]">
                    {lang === "ta" ? `${g.name.ta} தேர்வு` : `Go with ${g.name.en}`} →
                  </span>
                </span>
              </button>
            );
          })}
        </div>

        <p className="text-[12px] text-ink-soft mt-4">
          {chosen
            ? lang === "ta"
              ? "எப்போது வேண்டுமானாலும் மாற்றலாம்."
              : "You can switch any time."
            : lang === "ta"
              ? "பின்னர் கீழே உள்ள இணைப்பிலிருந்து மாற்றலாம்."
              : "You can change this later from the link at the bottom of the page."}
        </p>
      </section>
    </div>
  );
}
