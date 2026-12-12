"use client";

import { useEffect, useMemo, useRef } from "react";
import { useSearchParams } from "next/navigation";
import { GeolocateControl, Map as MlMap, NavigationControl, Popup, setWorkerUrl, type GeoJSONSource, type MapLayerMouseEvent } from "maplibre-gl";
import type { FeatureCollection, Point } from "geojson";
import "maplibre-gl/dist/maplibre-gl.css";
import { allPlaces, layersOf, placeById, type Layer, type Place } from "@/data/places";
import { buildMapStyle, PIN, type PinProps } from "@/lib/mapStyle";
import { useLang, useTheme, type Lang } from "@/lib/prefs";
import { istNow, openState, type Day, type IstNow } from "@/lib/time";
import { directionsHref, fixHref } from "@/lib/links";
import { directionsButtonHtml } from "./Directions";

const CHENNAI: [number, number] = [80.2707, 13.0827];

// Turbopack cannot resolve MapLibre's bundled worker URL; serve it from /public (copied on postinstall).
setWorkerUrl("/maplibre-gl-worker.mjs");

const esc = (s: string) => s.replace(/[&<>"]/g, (ch) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" })[ch]!);
const kfmt = (n: number) => (n >= 1000 ? `${(n / 1000).toFixed(n >= 10000 ? 0 : 1)}k` : String(n));

const DAY_NAME: Record<Day, string> = { sun: "Sunday", mon: "Monday", tue: "Tuesday", wed: "Wednesday", thu: "Thursday", fri: "Friday", sat: "Saturday" };
const clock = (m: number) => `${Math.floor(m / 60) % 12 || 12}${m % 60 ? ":" + String(m % 60).padStart(2, "0") : ""} ${Math.floor(m / 60) % 24 < 12 ? "AM" : "PM"}`;

/** "?when=mon-780" → the planned day/time; null means "right now". */
function parseWhen(v: string | null): IstNow | null {
  const m = v?.match(/^(sun|mon|tue|wed|thu|fri|sat)-(d{1,4})$/);
  return m ? { day: m[1] as Day, minutes: Number(m[2]) } : null;
}

function popupHtml(p: Place, lang: Lang, ink: string, when: IstNow | null) {
  const st0 = openState(p.hours, p.closed, when ?? istNow());
  const st = st0 && when ? { ...st0, label: `${DAY_NAME[when.day]} ${clock(when.minutes)}: ${st0.label.replace(/ today$/, "")}` } : st0;
  const name = (lang === "ta" && p.name.ta) || p.name.en;
  const status = st
    ? `<span style="display:inline-block;padding:1px 8px;border-radius:999px;font-size:11px;font-weight:600;background:${st.open ? "var(--leaf)" : "var(--brick)"};color:var(--paper-3)">${esc(st.label)}</span>`
    : `<span style="font-size:11px;color:var(--ink-soft)">${esc(p.hoursText)}</span>`;
  const rating = p.rating ? `<span style="font-size:12px;color:var(--ink-soft)">★ ${p.rating.toFixed(1)} · ${kfmt(p.reviews ?? 0)} reviews</span>` : "";
  const items = p.items?.length
    ? `<div style="font-size:13px;margin-top:7px">${p.category === "food" ? "" : "<b>Films:</b> "}${esc(p.items.slice(0, 3).join(" · "))}</div>`
    : "";
  const note = p.notes ? `<div style="font-size:12.5px;color:var(--ink-soft);margin-top:6px;line-height:1.45">${esc(p.notes)}</div>` : "";
  return `<div style="min-width:200px">
    <div style="display:flex;align-items:center;gap:6px;font-size:10.5px;letter-spacing:.14em;text-transform:uppercase;color:${ink};font-weight:700">
      <span style="width:8px;height:8px;border-radius:99px;background:${ink}"></span>${esc(p.sub)} · ${esc(p.area)}</div>
    <div style="font-family:var(--font-big-shoulders);font-weight:800;font-size:21px;letter-spacing:.03em;text-transform:uppercase;line-height:1;margin:5px 0 7px">${esc(name)}</div>
    <div style="display:flex;gap:8px;align-items:center;flex-wrap:wrap">${status}${rating}</div>${items}${note}
    <div style="display:flex;justify-content:space-between;align-items:center;gap:10px;margin-top:10px;padding-top:8px;border-top:1.5px dashed color-mix(in srgb, var(--ink) 25%, transparent)">
      <a href="${esc(fixHref(p))}" target="_blank" rel="noopener noreferrer" style="font-size:12px;color:var(--ink-soft)">Something wrong?</a>
      ${directionsButtonHtml(directionsHref(p), esc)}
    </div></div>`;
}

export default function CityMap() {
  const box = useRef<HTMLDivElement>(null);
  const map = useRef<MlMap | null>(null);
  const popup = useRef<Popup | null>(null);
  const theme = useTheme();
  const lang = useLang();
  const params = useSearchParams();
  const focus = params.get("place");
  const layer = params.get("layer") as Layer | null;
  const showParam = params.get("show");
  const show = useMemo(() => (showParam ? showParam.split(",").filter(Boolean) : null), [showParam]);
  const when = parseWhen(params.get("when"));

  // Latest values for the once-bound map event handlers
  const live = useRef({ theme, lang, when });
  useEffect(() => {
    live.current = { theme, lang, when };
  }, [theme, lang, when]);

  const pins = useMemo<FeatureCollection<Point, PinProps>>(
    () => ({
      type: "FeatureCollection",
      features: allPlaces
        .filter((p) => p.coords && (layer ? layersOf(p).includes(layer) : show ? show.includes(p.id) : p.category !== "chain") && (!show || show.includes(p.id)))
        .map((p) => ({
          type: "Feature" as const,
          geometry: { type: "Point" as const, coordinates: p.coords! },
          properties: { id: p.id, layer: layer ?? layersOf(p)[0] },
        })),
    }),
    [layer, show],
  );

  const openRef = useRef((p: Place) => {
    const m = map.current;
    if (!m || !p.coords) return;
    popup.current?.remove();
    const ink = PIN[live.current.theme][layersOf(p)[0]];
    popup.current = new Popup({ offset: 14, closeButton: true, maxWidth: "280px", focusAfterOpen: false })
      .setLngLat(p.coords)
      .setHTML(popupHtml(p, live.current.lang, ink, live.current.when))
      .addTo(m);
  });

  // Create once
  useEffect(() => {
    if (!box.current) return;
    const m = new MlMap({
      container: box.current,
      style: buildMapStyle(live.current.theme, pins, focus),
      center: CHENNAI,
      zoom: 11.4,
      minZoom: 8.5,
      maxZoom: 18,
      attributionControl: { compact: true },
      // The page always scrolls; Ctrl/⌘ + scroll (desktop) or two fingers (phone) move the map
      cooperativeGestures: true,
    });
    m.addControl(new NavigationControl({ showCompass: false }), "top-right");
    m.addControl(new GeolocateControl({ positionOptions: { enableHighAccuracy: true }, trackUserLocation: false }), "top-right");

    m.on("click", "pins", (e: MapLayerMouseEvent) => {
      const id = e.features?.[0]?.properties?.id as string | undefined;
      const p = id ? placeById(id) : undefined;
      if (p) openRef.current(p);
    });
    m.on("click", "clusters", async (e: MapLayerMouseEvent) => {
      const f = e.features?.[0];
      if (!f) return;
      const src = m.getSource("places") as GeoJSONSource;
      const zoom = await src.getClusterExpansionZoom(f.properties?.cluster_id as number);
      m.easeTo({ center: (f.geometry as Point).coordinates as [number, number], zoom: zoom + 0.3 });
    });
    for (const id of ["pins", "clusters"]) {
      m.on("mouseenter", id, () => (m.getCanvas().style.cursor = "pointer"));
      m.on("mouseleave", id, () => (m.getCanvas().style.cursor = ""));
    }
    map.current = m;
    return () => {
      popup.current?.remove();
      m.remove();
      map.current = null;
    };
    // created once; later changes flow through setStyle below
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  // Theme, layer filter and selection → one diffed style update
  useEffect(() => {
    map.current?.setStyle(buildMapStyle(theme, pins, focus), { diff: true });
  }, [theme, pins, focus]);

  // /?show=a,b,c → frame exactly those places
  useEffect(() => {
    const m = map.current;
    if (!m || !show?.length || focus) return;
    const pts = show.map((id) => placeById(id)?.coords).filter((c): c is [number, number] => !!c);
    if (!pts.length) return;
    window.setTimeout(() => document.getElementById("city-map")?.scrollIntoView({ behavior: "smooth", block: "start" }), 80);
    const lngs = pts.map((c) => c[0]);
    const lats = pts.map((c) => c[1]);
    m.fitBounds([[Math.min(...lngs), Math.min(...lats)], [Math.max(...lngs), Math.max(...lats)]], { padding: 70, maxZoom: 15, duration: 900 });
  }, [show, focus]);

  // Deep link: /?place=<id> → fly there and open its card
  useEffect(() => {
    const m = map.current;
    const p = focus ? placeById(focus) : undefined;
    if (!m || !p?.coords) return;
    // Arriving from a dashboard card or chat: bring the map into view before it flies
    window.setTimeout(() => document.getElementById("city-map")?.scrollIntoView({ behavior: "smooth", block: "start" }), 80);
    m.flyTo({ center: p.coords, zoom: Math.max(m.getZoom(), 15), speed: 1.1, essential: true });
    m.once("moveend", () => openRef.current(p));
  }, [focus, params]);

  // Close an open card when the language changes (it re-opens in the new language on next tap)
  useEffect(() => {
    popup.current?.remove();
  }, [lang]);

  return (
    <div className="absolute inset-0">
      <div ref={box} className="h-full w-full" />
    </div>
  );
}
