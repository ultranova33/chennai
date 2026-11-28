import type { Layer } from "@/data/places";

/** The only way any CTA links to the Home map. */
export function mapHref(opts: { place?: string; layer?: Layer } = {}) {
  const q = new URLSearchParams();
  if (opts.place) q.set("place", opts.place);
  if (opts.layer) q.set("layer", opts.layer);
  const s = q.toString();
  return s ? `/?${s}` : "/";
}
