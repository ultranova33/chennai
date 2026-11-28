import type { Place } from "@/data/places";
import { directionsHref } from "@/lib/links";

/** Bright red, same in Day and Night: the one colour that always means "go there". */
export const DIRECTIONS_RED = "#E3262B";
export const DIRECTIONS_RED_DARK = "#B81D21";

/** Map pin glyph (white body, red dot) used inside the button. */
export const PIN_SVG = `<svg viewBox="0 0 24 24" width="18" height="18" aria-hidden="true"><path d="M12 23s-7.5-8.1-7.5-13.6a7.5 7.5 0 0 1 15 0C19.5 14.9 12 23 12 23Z" fill="#fff"/><circle cx="12" cy="9.6" r="3" fill="${DIRECTIONS_RED}"/></svg>`;

function Pin({ size = 18 }: { size?: number }) {
  return (
    <svg viewBox="0 0 24 24" width={size} height={size} aria-hidden="true" className="shrink-0">
      <path d="M12 23s-7.5-8.1-7.5-13.6a7.5 7.5 0 0 1 15 0C19.5 14.9 12 23 12 23Z" fill="#fff" />
      <circle cx="12" cy="9.6" r="3" fill={DIRECTIONS_RED} />
    </svg>
  );
}

/** The big red "Directions" button: opens Google Maps directions to the place. */
export function DirectionsButton({ p, label = "Directions", size = "md", full = false }: { p: Place; label?: string; size?: "sm" | "md"; full?: boolean }) {
  const sm = size === "sm";
  return (
    <a
      href={directionsHref(p)}
      target="_blank"
      rel="noopener noreferrer"
      aria-label={`${label} to ${p.name.en} (opens Google Maps)`}
      className={`group inline-flex items-center justify-center gap-1.5 rounded-full border-[1.5px] border-ink text-white font-display font-extrabold uppercase tracking-[0.1em] shadow-[2px_2px_0_var(--ink)] transition hover:-translate-y-0.5 hover:shadow-[3px_3px_0_var(--ink)] ${
        sm ? "px-3.5 py-1.5 text-[13px]" : "px-4 py-2 text-[15px]"
      } ${full ? "w-full" : ""}`}
      style={{ background: DIRECTIONS_RED }}
    >
      <Pin size={sm ? 16 : 19} />
      {label}
    </a>
  );
}

/** Same button as an HTML string, for the MapLibre popup. */
export function directionsButtonHtml(href: string, esc: (s: string) => string) {
  return `<a href="${esc(href)}" target="_blank" rel="noopener noreferrer" style="display:inline-flex;align-items:center;gap:6px;padding:7px 14px;border-radius:999px;border:1.5px solid var(--ink);box-shadow:2px 2px 0 var(--ink);background:${DIRECTIONS_RED};color:#fff;font-family:var(--font-big-shoulders);font-weight:800;letter-spacing:.1em;text-transform:uppercase;font-size:14px;text-decoration:none">${PIN_SVG}Directions</a>`;
}
