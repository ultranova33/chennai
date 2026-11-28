"use client";

import Link from "next/link";
import type { CSSProperties, ReactNode } from "react";
import { useLang } from "@/lib/prefs";
import { translate, type DictKey } from "@/lib/i18n";

/**
 * A printed stamp used as a doorway into a dashboard.
 * Each stamp has its own ink field (India Post style) — same inks in Day and Night.
 */
export default function StampTile({
  href,
  title,
  sub,
  art,
  field,
  darkText = false,
  tilt = 0,
  wide = false,
  className = "",
}: {
  href: string;
  title: DictKey;
  sub: DictKey;
  art: ReactNode;
  field: string;
  darkText?: boolean;
  tilt?: number;
  wide?: boolean;
  className?: string;
}) {
  const lang = useLang();
  const other = lang === "en" ? "ta" : "en";
  const fg = darkText ? "#2E1D10" : "#F6ECD6";

  return (
    <Link
      href={href}
      className={`group block transition-transform duration-300 ease-out hover:-translate-y-1.5 hover:rotate-0! focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-brick ${className}`}
      style={{ rotate: `${tilt}deg` }}
    >
      <div className="stamp h-full">
        <div className="stamp-field flex" style={{ "--field": field, color: fg } as CSSProperties}>
          <div className={`flex w-full ${wide ? "flex-row items-center gap-2 p-3" : "flex-col px-3 pt-2.5 pb-3"}`}>
            {!wide && (
              <span className={`self-end text-[12px] leading-none opacity-85 ${other === "ta" ? "font-tamil" : "font-display tracking-[0.16em] uppercase"}`}>
                {translate(title, other)}
              </span>
            )}
            <div className={`flex items-center justify-center ${wide ? "w-[42%] shrink-0" : "flex-1 py-2 min-h-0"}`}>
              <div className="relative transition-transform duration-500 group-hover:scale-[1.05] group-hover:-rotate-2 h-full w-full flex items-center justify-center">
                <span aria-hidden="true" className="absolute inset-[-6%] rounded-full bg-[radial-gradient(circle,rgba(255,248,230,0.26)_0%,rgba(255,248,230,0.1)_45%,transparent_68%)]" />
                <span className="relative w-full flex justify-center">{art}</span>
              </div>
            </div>
            <div className={wide ? "flex-1 min-w-0" : ""}>
              {wide && (
                <span className={`block text-[12px] leading-none opacity-85 mb-2 ${other === "ta" ? "font-tamil" : "font-display tracking-[0.16em] uppercase"}`}>
                  {translate(title, other)}
                </span>
              )}
              <span className="tile-title block font-display font-extrabold uppercase text-[1.35rem] md:text-[1.55rem] tracking-[0.06em] leading-[0.95]">
                {translate(title, lang)}
              </span>
              <span className="block text-[13px] mt-1.5 leading-snug opacity-90">{translate(sub, lang)}</span>
            </div>
          </div>
        </div>
      </div>
    </Link>
  );
}
