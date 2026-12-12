"use client";

import { useEffect, useRef, useState, type FormEvent } from "react";
import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import { Akka, Anna } from "./art/Mascots";
import { closeChat, openChat, setPersona, useMascot, type Persona } from "@/lib/mascot";
import { respond, STARTER_CHIPS, type BotReply, type Card, type LatLng, type Query } from "@/lib/chat/engine";
import { setThemePref, useLang, useTheme, type Lang } from "@/lib/prefs";
import { mapHref } from "@/lib/mapLink";
import { DirectionsButton } from "./Directions";
import { placeById } from "@/data/places";
import { FestiveProp, useFestiveLine } from "./Festive";

type Msg = { id: number; from: "bot" | "you"; text: string; reply?: BotReply; ask?: string };

const LINES: Record<string, Record<Lang, string>> = {
  "/": { en: "Vanakkam! Ask me for a dish, a mood or a place.", ta: "வணக்கம்! ஒரு உணவு, மனநிலை அல்லது இடம் கேளுங்கள்." },
  "/explore": { en: "Must-visit or hidden gems? Rendu-um semma!", ta: "கட்டாயம் பார்க்க அல்லது மறைந்த முத்துக்கள்?" },
  "/food": { en: "Pasikudha? Tell me your craving.", ta: "பசிக்குதா? என்ன சாப்பிடலாம்?" },
  "/culture": { en: "Temples, sabhas, kolam. Kalaachaaram time!", ta: "கோவில், சபா, கோலம்: கலாச்சார நேரம்!" },
  "/movies": { en: "Cinema-na Chennai, Chennai-na cinema!", ta: "சினிமான்னா சென்னை!" },
};
const NIGHT_LINE: Record<Lang, string> = { en: "Night ride ah? Ask me for late-night spots.", ta: "இரவு சவாரியா? இரவு இடங்களைக் கேளுங்கள்." };

const GREETING: Record<Persona, string> = {
  anna: "Vanakkam machi! Naan Anna. Tell me a dish, a mood or a place and I'll find it on the map.",
  akka: "Vanakkam kanna! Naan Akka. Sollu, what are you in the mood for? I'll show you on the map.",
};
const FIRST: Msg = { id: 1, from: "bot", text: "", reply: { text: "", chips: STARTER_CHIPS } };

const nextId = (old: Msg[]) => (old[old.length - 1]?.id ?? 0) + 1;
const addYou = (old: Msg[], text: string): Msg[] => [...old, { id: nextId(old), from: "you", text }];
const addBot = (old: Msg[], reply: BotReply, ask?: string): Msg[] => [...old, { id: nextId(old), from: "bot", text: reply.text, reply, ask }];

function Figure({ persona, className, wave }: { persona: Persona; className?: string; wave?: boolean }) {
  return persona === "anna" ? <Anna className={className} wave={wave} /> : <Akka className={className} wave={wave} />;
}
function Head({ persona, className }: { persona: Persona; className?: string }) {
  return persona === "anna" ? <Anna crop="head" className={className} /> : <Akka crop="head" className={className} />;
}

function ResultCard({ c, onPick }: { c: Card; onPick: (c: Card) => void }) {
  const p = placeById(c.id);
  return (
    <div className="bg-paper-3 border-[1.5px] border-ink/80 rounded-[10px] transition hover:-translate-y-0.5 hover:shadow-[3px_3px_0_var(--ink)]">
    <button
      type="button"
      disabled={!c.pinned}
      onClick={() => onPick(c)}
      className="w-full text-left px-3 pt-2.5 pb-1.5 enabled:cursor-pointer"
    >
      {c.slot && (
        <span className="inline-block mb-1 rounded-full bg-turmeric text-[#2E1D10] px-2.5 py-0.5 font-display font-bold uppercase tracking-[0.14em] text-[11px]">
          {c.slot}
        </span>
      )}
      <span className="flex items-baseline justify-between gap-2">
        <span className="font-display font-extrabold uppercase tracking-[0.04em] text-[16px] leading-tight">{c.name}</span>
        {c.rating && <span className="shrink-0 text-[12px] text-ink-soft">★ {c.rating.toFixed(1)}</span>}
      </span>
      <span className="flex flex-wrap items-center gap-x-2 gap-y-1 mt-1 text-[12px] text-ink-soft">
        <span>
          {c.area}
          {c.km !== undefined ? ` · ${c.km} km` : ""}
        </span>
        {c.status && (
          <span
            className={`px-2 py-px rounded-full font-medium ${c.open === true ? "bg-leaf text-paper-3" : c.open === false ? "bg-brick/90 text-paper-3" : "bg-paper-2 text-ink-soft"}`}
          >
            {c.status}
          </span>
        )}
        {!c.pinned && <span className="italic">no pin yet</span>}
      </span>
      <span className="block mt-1 text-[13px] leading-snug">{c.line}</span>
    </button>
    {p && (
      <div className="px-3 pb-2.5 pt-0.5">
        <DirectionsButton p={p} size="sm" />
      </div>
    )}
    </div>
  );
}

/** Share a day plan: native share sheet on phones, copy-to-clipboard elsewhere. */
function SharePlan({ cards }: { cards: Card[] }) {
  const [copied, setCopied] = useState(false);
  const share = async () => {
    const plan = cards.map((c) => `${c.id}.${encodeURIComponent(c.slot ?? "")}`).join("~");
    const url = `${window.location.origin}/?plan=${plan}`;
    const title = "Our Chennai day plan";
    try {
      if (navigator.share) await navigator.share({ title, text: `${title}: ${cards.map((c) => c.name).join(" → ")}`, url });
      else {
        await navigator.clipboard.writeText(url);
        setCopied(true);
        window.setTimeout(() => setCopied(false), 2200);
      }
    } catch {
      /* share sheet dismissed */
    }
  };
  return (
    <button
      type="button"
      onClick={share}
      className="w-full rounded-full border-[1.5px] border-ink bg-turmeric/30 px-4 py-2 font-display font-extrabold uppercase tracking-[0.12em] text-[13px] cursor-pointer hover:bg-turmeric/60"
    >
      {copied ? "Link copied" : "Share this plan ↗"}
    </button>
  );
}

export default function Mascot() {
  const m = useMascot();
  const theme = useTheme();
  const lang = useLang();
  const path = usePathname();
  const router = useRouter();

  const [msgs, setMsgs] = useState<Msg[]>([FIRST]);
  const [draft, setDraft] = useState("");
  const [bubbleFor, setBubbleFor] = useState<string | null>(path);
  const [handledPending, setHandledPending] = useState(0);
  const [prev, setPrev] = useState<Query | null>(null);
  const [loc, setLoc] = useState<LatLng | null>(null);
  const ran = useRef(1);
  const listRef = useRef<HTMLDivElement>(null);

  // New page → show its speech bubble again
  const [prevPath, setPrevPath] = useState(path);
  if (path !== prevPath) {
    setPrevPath(path);
    setBubbleFor(path);
  }
  // Guide just picked → they say hello
  const [prevChooser, setPrevChooser] = useState(m.chooser);
  if (m.chooser !== prevChooser) {
    setPrevChooser(m.chooser);
    if (!m.chooser) setBubbleFor(path);
  }

  const ask = (text: string) => {
    const reply = respond(text, { persona: m.persona, theme, loc, prev });
    if (reply.query) setPrev(reply.query);
    setMsgs((old) => addBot(addYou(old, text), reply, text));
  };

  // Opened from a shared plan link (/?plan=...) → show it in the chat once
  useEffect(() => {
    const plan = new URLSearchParams(window.location.search).get("plan");
    if (plan) openChat(`shared plan: ${plan}`);
  }, []);

  // The speech bubble says its line, then gets out of the way
  useEffect(() => {
    if (bubbleFor === null) return;
    const t = window.setTimeout(() => setBubbleFor(null), 9000);
    return () => window.clearTimeout(t);
  }, [bubbleFor]);

  // A prompt queued from elsewhere (mood tickets, CTAs) → answer it
  if (m.pending && m.pending.id !== handledPending) {
    setHandledPending(m.pending.id);
    ask(m.pending.text);
  }

  const focusPlace = (c: Card) => {
    router.push(mapHref({ place: c.id, when: c.when }), { scroll: false });
    if (path === "/") document.getElementById("city-map")?.scrollIntoView({ behavior: "smooth", block: "start" });
    if (window.matchMedia("(max-width: 767px)").matches) window.setTimeout(closeChat, 1200);
  };

  // Side effects of new bot replies (theme, persona, map, location), external systems only
  useEffect(() => {
    for (const msg of msgs) {
      if (msg.id <= ran.current) continue;
      ran.current = msg.id;
      const r = msg.reply;
      if (!r) continue;
      for (const e of r.effects ?? []) {
        if (e.kind === "theme") setThemePref(e.value);
        if (e.kind === "persona") setPersona(e.value);
        if (e.kind === "layer") router.push(mapHref({ layer: e.value ?? undefined }), { scroll: false });
        if (e.kind === "focus") {
          router.push(mapHref({ place: e.placeId, when: e.when }), { scroll: false });
          if (path === "/") document.getElementById("city-map")?.scrollIntoView({ behavior: "smooth", block: "start" });
          if (window.matchMedia("(max-width: 767px)").matches) window.setTimeout(closeChat, 1400);
        }
      }
      if (r.needLocation && msg.ask) {
        const question = msg.ask;
        const retry = (here: LatLng | null) => {
          const reply = here
            ? respond(question, { persona: m.persona, theme, loc: here, prev })
            : respond(question.replace(/\b(near me|nearby|close to me|around me|closest|nearest)\b/gi, ""), { persona: m.persona, theme, prev });
          if (reply.query) setPrev(reply.query);
          setMsgs((old) => addBot(old, here ? reply : { ...reply, text: `No location, so here's the best overall. ${reply.text}` }));
        };
        if (!("geolocation" in navigator)) retry(null);
        else
          navigator.geolocation.getCurrentPosition(
            (pos) => {
              const here = { lat: pos.coords.latitude, lng: pos.coords.longitude };
              setLoc(here);
              retry(here);
            },
            () => retry(null),
            { enableHighAccuracy: true, timeout: 8000 },
          );
      }
    }
    listRef.current?.scrollTo({ top: listRef.current.scrollHeight, behavior: "smooth" });
  }, [msgs, router, path, m.persona, theme, prev]);

  const send = (text: string) => {
    const t = text.trim();
    if (!t) return;
    ask(t);
    setDraft("");
  };
  const onSubmit = (e: FormEvent) => {
    e.preventDefault();
    send(draft);
  };

  const festiveLine = useFestiveLine();
  const line = path === "/" && festiveLine ? festiveLine : theme === "night" && path === "/" ? NIGHT_LINE[lang] : (LINES[path] ?? LINES["/"])[lang];
  const name = m.persona === "anna" ? "Anna" : "Akka";

  return (
    <>
      {/* Corner mascot */}
      {!m.open && !m.chooser && (
        <div className="fixed bottom-3 right-3 md:bottom-5 md:right-6 z-40 flex items-end gap-2 pointer-events-none">
          {bubbleFor === path && (
            <div
              key={path + theme + lang}
              className="bubble-in pointer-events-auto relative max-w-[220px] mb-16 md:mb-20 bg-paper-3 border-[1.5px] border-ink rounded-2xl px-4 py-3 text-[14px] leading-snug shadow-[3px_3px_0_var(--ink)]"
              style={{ animationDelay: "1.6s" }}
            >
              <button
                type="button"
                onClick={() => setBubbleFor(null)}
                aria-label="Dismiss"
                className="absolute -top-2.5 -right-2.5 w-6 h-6 rounded-full bg-ink text-paper text-[12px] leading-6 cursor-pointer"
              >
                ×
              </button>
              <span className="block font-display uppercase tracking-[0.14em] text-[12px] text-brick">{name}</span>
              {line}
              <span aria-hidden="true" className="absolute -right-[9px] bottom-5 w-4 h-4 bg-paper-3 border-r-[1.5px] border-b-[1.5px] border-ink -rotate-45" />
            </div>
          )}
          <button
            type="button"
            onClick={() => openChat()}
            aria-label={`Chat with ${name}`}
            className="pointer-events-auto group relative cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-brick"
          >
            <span aria-hidden="true" className="absolute left-1/2 bottom-0 -translate-x-1/2 w-20 h-3 rounded-[50%] bg-ink/25 blur-[2px]" />
            <FestiveProp />
            <span className="mascot-bob block">
              <Figure persona={m.persona} wave className="w-[74px] md:w-[92px] h-auto transition-transform group-hover:-translate-y-1" />
            </span>
          </button>
        </div>
      )}

      {/* Chat drawer */}
      {m.open && (
        <section
          aria-label={`Chat with ${name}`}
          className="bubble-in fixed z-50 bottom-0 right-0 md:bottom-5 md:right-6 w-full md:w-[410px] h-[80dvh] md:h-[min(660px,calc(100dvh-2.5rem))] flex flex-col bg-paper-3 border-[1.5px] border-ink rounded-t-2xl md:rounded-2xl overflow-hidden shadow-[6px_6px_0_var(--ink)]"
        >
          <header className="flex items-center gap-3 px-4 py-3 border-b-[1.5px] border-ink bg-paper-2">
            <Head persona={m.persona} className="w-11 h-11 rounded-full bg-turmeric/40 border-[1.5px] border-ink" />
            <div className="flex-1 min-w-0">
              <p className="font-display font-extrabold uppercase tracking-[0.12em] text-xl leading-none">{name}</p>
              <p className="text-[12px] text-ink-soft mt-0.5">Your local. Knows {`100+`} spots.</p>
            </div>
            <button type="button" onClick={closeChat} aria-label="Close chat" className="ml-1 w-8 h-8 rounded-full border-[1.5px] border-ink font-display text-lg leading-none cursor-pointer hover:bg-ink hover:text-paper">
              ×
            </button>
          </header>

          <div ref={listRef} className="flex-1 overflow-y-auto px-4 py-4 space-y-3">
            {msgs.map((msg) =>
              msg.from === "you" ? (
                <p key={msg.id} className="ml-auto max-w-[80%] w-fit bg-indigo text-paper-3 rounded-2xl rounded-br-md px-3.5 py-2 text-[15px]">
                  {msg.text.startsWith("shared plan:") ? "Open the shared plan" : msg.text}
                </p>
              ) : (
                <div key={msg.id} className="max-w-[92%] space-y-2">
                  <p className="bg-paper border-[1.5px] border-ink rounded-2xl rounded-bl-md px-3.5 py-2.5 text-[15px] leading-relaxed">
                    {msg.id === 1 ? GREETING[m.persona] : msg.text}
                  </p>
                  {!!msg.reply?.cards?.length && (
                    <div className="space-y-1.5">
                      {msg.reply.cards.map((c) => (
                        <ResultCard key={c.id} c={c} onPick={focusPlace} />
                      ))}
                      {msg.reply.cards.length > 1 && msg.reply.cards.every((c) => c.slot) && <SharePlan cards={msg.reply.cards} />}
                    </div>
                  )}
                  {!!msg.reply?.actions?.length && (
                    <div className="flex flex-wrap gap-1.5">
                      {msg.reply.actions.map((a) =>
                        a.kind !== "link" ? null : a.external ? (
                          <a
                            key={a.label}
                            href={a.href}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="text-[13px] px-3 py-1.5 border-[1.5px] border-ink bg-turmeric text-[#2E1D10] font-display uppercase tracking-[0.12em] shadow-[2px_2px_0_var(--ink)]"
                          >
                            {a.label}
                          </a>
                        ) : (
                          <Link
                            key={a.label}
                            href={a.href}
                            onClick={() => closeChat()}
                            className="text-[13px] px-3 py-1.5 border-[1.5px] border-ink bg-turmeric text-[#2E1D10] font-display uppercase tracking-[0.12em] shadow-[2px_2px_0_var(--ink)]"
                          >
                            {a.label}
                          </Link>
                        ),
                      )}
                    </div>
                  )}
                  {!!msg.reply?.chips?.length && (
                    <div className="flex flex-wrap gap-1.5">
                      {msg.reply.chips.map((c) => (
                        <button
                          key={c}
                          type="button"
                          onClick={() => send(c)}
                          className="text-[13px] px-3 py-1 border-[1.5px] border-ink/70 rounded-full cursor-pointer hover:bg-turmeric/30"
                        >
                          {c}
                        </button>
                      ))}
                    </div>
                  )}
                </div>
              ),
            )}
          </div>

          <form onSubmit={onSubmit} className="flex gap-2 p-2.5 border-t-[1.5px] border-ink bg-paper-2">
            <label htmlFor="chat-input" className="sr-only">
              Message {name}
            </label>
            <input
              id="chat-input"
              value={draft}
              onChange={(e) => setDraft(e.target.value)}
              placeholder="Ghee roast in Mylapore, open now…"
              autoComplete="off"
              className="flex-1 min-w-0 bg-paper-3 border-[1.5px] border-ink/60 rounded-full px-4 py-2.5 text-[15px] placeholder:text-ink-soft/70 outline-none focus:border-ink"
            />
            <button type="submit" className="px-4 rounded-full font-display font-extrabold uppercase tracking-[0.14em] bg-ink text-paper-3 cursor-pointer hover:bg-brick">
              Sollu
            </button>
          </form>
        </section>
      )}
    </>
  );
}
