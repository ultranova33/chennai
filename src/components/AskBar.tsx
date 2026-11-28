"use client";

import { useState, type FormEvent } from "react";
import { openChat, useMascot } from "@/lib/mascot";
import { Akka, Anna } from "./art/Mascots";
import { useLang } from "@/lib/prefs";

const PLACEHOLDER = {
  en: "Ask anything: ghee roast in Mylapore, quiet place to read, where was Vikram shot…",
  ta: "ஏதாவது கேளுங்கள்: மயிலாப்பூரில் நெய் ரோஸ்ட், அமைதியான இடம்…",
};

/** The front door to Anna/Akka: type a need, the chat opens with the answer and the map flies there. */
export default function AskBar() {
  const [text, setText] = useState("");
  const { persona } = useMascot();
  const lang = useLang();
  const onSubmit = (e: FormEvent) => {
    e.preventDefault();
    const t = text.trim();
    openChat(t || undefined);
    setText("");
  };
  const Head = persona === "anna" ? Anna : Akka;
  return (
    <form onSubmit={onSubmit} className="flex items-center gap-2 bg-paper-3 border-[1.5px] border-ink rounded-full pl-1.5 pr-1.5 py-1.5 shadow-[3px_3px_0_var(--ink)] focus-within:shadow-[4px_4px_0_var(--brick)] transition-shadow">
      <Head crop="head" className="w-10 h-10 shrink-0 rounded-full bg-turmeric/40 border-[1.5px] border-ink" />
      <label htmlFor="ask-bar" className="sr-only">
        Ask Anna or Akka
      </label>
      <input
        id="ask-bar"
        value={text}
        onChange={(e) => setText(e.target.value)}
        placeholder={PLACEHOLDER[lang]}
        autoComplete="off"
        className="flex-1 min-w-0 bg-transparent px-2 py-2 text-[15px] md:text-[16px] placeholder:text-ink-soft/75 outline-none"
      />
      <button type="submit" className="shrink-0 rounded-full bg-ink text-paper-3 px-4 md:px-5 py-2.5 font-display font-extrabold uppercase tracking-[0.14em] text-[14px] cursor-pointer hover:bg-brick transition-colors">
        Sollu
      </button>
    </form>
  );
}
