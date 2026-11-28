"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { setLang, setThemePref, useLang, useThemePref, type ThemePref } from "@/lib/prefs";
import { useT, type DictKey } from "@/lib/i18n";
import { FestiveOrnaments } from "./Festive";

const NAV: { href: string; key: DictKey }[] = [
  { href: "/", key: "home" },
  { href: "/explore", key: "explore" },
  { href: "/food", key: "food" },
  { href: "/culture", key: "culture" },
  { href: "/movies", key: "movies" },
];

function Sun() {
  return (
    <svg viewBox="0 0 20 20" className="w-4 h-4" aria-hidden="true">
      <circle cx="10" cy="10" r="4" fill="currentColor" />
      <g stroke="currentColor" strokeWidth="1.6" strokeLinecap="round">
        <path d="M10 1.5v2.2M10 16.3v2.2M1.5 10h2.2M16.3 10h2.2M4 4l1.5 1.5M14.5 14.5L16 16M4 16l1.5-1.5M14.5 5.5L16 4" />
      </g>
    </svg>
  );
}
function Moon() {
  return (
    <svg viewBox="0 0 20 20" className="w-4 h-4" aria-hidden="true">
      <path d="M14.5 13.2A6.5 6.5 0 0 1 7 3.2a7 7 0 1 0 7.5 10Z" fill="currentColor" />
    </svg>
  );
}

function Toggle<T extends string>({
  label,
  value,
  options,
  onChange,
}: {
  label: string;
  value: T;
  options: { v: T; node: React.ReactNode; aria: string }[];
  onChange: (v: T) => void;
}) {
  return (
    <div role="radiogroup" aria-label={label} translate="no" className="flex items-center border-[1.5px] border-ink bg-paper-3/60 p-0.5">
      {options.map((o) => (
        <button
          key={o.v}
          type="button"
          role="radio"
          aria-checked={value === o.v}
          aria-label={o.aria}
          onClick={() => onChange(o.v)}
          className={`h-7 min-w-8 px-2 flex items-center justify-center font-display text-[13px] tracking-[0.12em] uppercase cursor-pointer transition-colors ${
            value === o.v ? "bg-ink text-paper-3" : "text-ink hover:bg-paper-2"
          }`}
        >
          {o.node}
        </button>
      ))}
    </div>
  );
}

export default function Header() {
  const t = useT();
  const lang = useLang();
  const pref = useThemePref();
  const path = usePathname();

  return (
    <header className="relative z-10 px-4 md:px-10 pt-3">
      {/* Top line */}
      <div className="keep-tracking flex items-center justify-between gap-3 font-display uppercase tracking-[0.22em] text-[11px] md:text-[12px] text-ink-soft">
        <span>13.0827° N · 80.2707° E</span>
        <span>Est. 1639</span>
      </div>
      <div className="rule-double mt-2" />

      {/* Masthead */}
      <div className="grid grid-cols-2 md:grid-cols-[1fr_auto_1fr] items-center gap-y-2 gap-x-4 py-3 md:py-4">
        <div className="justify-self-start">
          <Toggle
            label="Language"
            value={lang}
            onChange={setLang}
            options={[
              { v: "en", node: "EN", aria: "English" },
              { v: "ta", node: <span className="font-tamil normal-case tracking-normal">தமிழ்</span>, aria: "Tamil" },
            ]}
          />
        </div>

        {/* Wordmark: never machine-translated */}
        <Link href="/" translate="no" aria-label="Chennai, home" className="relative col-span-2 md:col-span-1 order-last md:order-none flex flex-col items-center text-center">
          <FestiveOrnaments />
          <span className="keep-tracking font-display font-extrabold text-ink text-[3.4rem] md:text-[5.6rem] tracking-[0.08em] leading-[0.85] misprint pl-[0.08em]">
            CHENNAI
          </span>
          <span className="font-tamil font-bold text-brick text-lg md:text-2xl leading-none mt-2 md:mt-3 tracking-[0.04em]">சென்னை</span>
        </Link>

        <div className="justify-self-end">
          <Toggle<ThemePref>
            label="Day or night"
            value={pref}
            onChange={setThemePref}
            options={[
              { v: "day", node: <Sun />, aria: t("day") },
              { v: "night", node: <Moon />, aria: t("night") },
              { v: "auto", node: t("auto"), aria: t("auto") },
            ]}
          />
        </div>
      </div>

      {/* Section ribbon */}
      <nav aria-label="Sections" className="border-y-[1.5px] border-ink">
        <ul className="flex items-center justify-center flex-wrap gap-x-1 py-1.5 font-display uppercase text-[13px] md:text-[15px] tracking-[0.2em]">
          {NAV.map((n, i) => {
            const active = n.href === "/" ? path === "/" : path.startsWith(n.href);
            return (
              <li key={n.href} className="flex items-center">
                {i > 0 && (
                  <span aria-hidden="true" className="text-zari text-[9px] px-2 md:px-3">
                    ◆
                  </span>
                )}
                <Link
                  href={n.href}
                  aria-current={active ? "page" : undefined}
                  className={`px-1.5 py-0.5 transition-colors ${active ? "bg-ink text-paper-3" : "text-ink hover:text-brick"}`}
                >
                  {t(n.key)}
                </Link>
              </li>
            );
          })}
        </ul>
      </nav>
    </header>
  );
}
