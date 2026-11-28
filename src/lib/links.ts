import type { Place } from "@/data/places";

/**
 * Outbound links. Directions search Google Maps by name + area, so they land on the real
 * venue even where our pin is approximate. No API key involved.
 */
export function directionsHref(p: Place) {
  const q = `${p.name.en}, ${p.area.replace(/\s*\(.*?\)/g, "")}, Chennai`;
  return `https://www.google.com/maps/dir/?api=1&destination=${encodeURIComponent(q)}`;
}

/** Where corrections and suggestions go. Swap for a Google Form URL any time. */
export const FEEDBACK_BASE = "https://github.com/ultranova33/chennai/issues/new";

export function fixHref(p?: Place) {
  const title = p ? `Fix: ${p.name.en} (${p.area})` : "Suggest a place";
  const body = p
    ? `What's wrong with "${p.name.en}"? (location, timings, closed, rating, something else)\n\n`
    : "Place name:\nArea:\nWhy people should go:\nGoogle Maps link (optional):\n";
  return `${FEEDBACK_BASE}?title=${encodeURIComponent(title)}&body=${encodeURIComponent(body)}`;
}
