import type { Layer } from "@/data/places";
import type { Day } from "./time";

export type When = { day: Day; minutes: number };

/** The only way any CTA links to the Home map. */
export function mapHref(opts: { place?: string; layer?: Layer; when?: When; show?: string[] } = {}) {
  const q = new URLSearchParams();
  if (opts.place) q.set("place", opts.place);
  if (opts.layer) q.set("layer", opts.layer);
  if (opts.when) q.set("when", `${opts.when.day}-${opts.when.minutes}`);
  if (opts.show?.length) q.set("show", opts.show.join(","));
  const s = q.toString();
  return s ? `/?${s}` : "/";
}
