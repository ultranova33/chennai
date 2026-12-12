import type { StyleSpecification } from "maplibre-gl";
import type { FeatureCollection, Point } from "geojson";
import type { Layer } from "@/data/places";
import type { Theme } from "./prefs";

/**
 * Hand-authored MapLibre style over OpenFreeMap (OpenMapTiles schema, live OSM data, no key).
 * Day = sepia field-guide engraving. Night = Central Station dusk.
 */

const P = {
  // Hand-tinted parchment chart
  day: {
    bg: "#EBDCBC",
    land2: "#E2CFA6",
    park: "#CFC793",
    water: "#9DBFB4",
    waterLine: "#4F7F76",
    building: "#D9C196",
    buildingLine: "#9B7C55",
    minor: "#7A5E40",
    major: "#2E1D10",
    motorway: "#A8361F",
    rail: "#6A4F35",
    label: "#2E1D10",
    labelSoft: "#6A4F35",
    halo: "#EFE2C6",
    waterLabel: "#0F5E5B",
  },
  // Marina midnight: indigo paper, sodium-lamp arterials
  night: {
    bg: "#151A2E",
    land2: "#1A2038",
    park: "#1C2C33",
    water: "#0E2B3A",
    waterLine: "#2F6E78",
    building: "#222A48",
    buildingLine: "#323C63",
    minor: "#47507A",
    major: "#B9AE95",
    motorway: "#E9AE3E",
    rail: "#6A6F98",
    label: "#EFE2C6",
    labelSoft: "#B9AE95",
    halo: "#151A2E",
    waterLabel: "#46B3A8",
  },
} as const;

const FONT = ["Noto Sans Regular"];
const FONT_BOLD = ["Noto Sans Bold"];
const FONT_ITALIC = ["Noto Sans Italic"];

/** Pin inks per layer, matched to the CSS tokens of each theme. */
export const PIN: Record<Theme, Record<Layer, string>> = {
  day: { "must-visit": "#0F5E5B", "hidden-gems": "#2B3768", food: "#A8361F", culture: "#A3224E", cinema: "#C9851A", chains: "#4E7A2C" },
  night: { "must-visit": "#46B3A8", "hidden-gems": "#8FA2E0", food: "#E0694A", culture: "#E06A93", cinema: "#E9AE3E", chains: "#8DBB5E" },
};
const PIN_UI = {
  day: { stroke: "#2E1D10", cluster: "#F7EEDB", clusterText: "#2E1D10", ring: "#A8361F" },
  night: { stroke: "#EFE2C6", cluster: "#232B4B", clusterText: "#EFE2C6", ring: "#E9AE3E" },
};

export type PinProps = { id: string; layer: Layer };

export function buildMapStyle(theme: Theme, pins: FeatureCollection<Point, PinProps>, selected: string | null): StyleSpecification {
  const c = P[theme];
  const u = PIN_UI[theme];
  const ink = PIN[theme];
  return {
    version: 8,
    glyphs: "https://tiles.openfreemap.org/fonts/{fontstack}/{range}.pbf",
    sources: {
      osm: { type: "vector", url: "https://tiles.openfreemap.org/planet" },
      places: { type: "geojson", data: pins, cluster: true, clusterRadius: 42, clusterMaxZoom: 13 },
    },
    layers: [
      { id: "bg", type: "background", paint: { "background-color": c.bg } },
      {
        id: "landuse",
        type: "fill",
        source: "osm",
        "source-layer": "landuse",
        filter: ["in", ["get", "class"], ["literal", ["residential", "commercial", "industrial", "retail"]]],
        paint: { "fill-color": c.land2, "fill-opacity": 0.6 },
      },
      {
        id: "park",
        type: "fill",
        source: "osm",
        "source-layer": "park",
        paint: { "fill-color": c.park, "fill-opacity": 0.8 },
      },
      {
        id: "landcover",
        type: "fill",
        source: "osm",
        "source-layer": "landcover",
        filter: ["in", ["get", "class"], ["literal", ["grass", "wood", "farmland", "wetland"]]],
        paint: { "fill-color": c.park, "fill-opacity": 0.5 },
      },
      {
        id: "water",
        type: "fill",
        source: "osm",
        "source-layer": "water",
        paint: { "fill-color": c.water },
      },
      {
        id: "water-edge",
        type: "line",
        source: "osm",
        "source-layer": "water",
        paint: { "line-color": c.waterLine, "line-width": 0.8, "line-opacity": 0.7 },
      },
      {
        id: "waterway",
        type: "line",
        source: "osm",
        "source-layer": "waterway",
        paint: { "line-color": c.waterLine, "line-width": ["interpolate", ["linear"], ["zoom"], 10, 0.6, 16, 3] },
      },
      {
        id: "building",
        type: "fill",
        source: "osm",
        "source-layer": "building",
        minzoom: 13,
        paint: { "fill-color": c.building, "fill-outline-color": c.buildingLine, "fill-opacity": 0.9 },
      },
      {
        id: "rail",
        type: "line",
        source: "osm",
        "source-layer": "transportation",
        filter: ["==", ["get", "class"], "rail"],
        paint: { "line-color": c.rail, "line-width": 1, "line-dasharray": [3, 2] },
      },
      {
        id: "road-minor",
        type: "line",
        source: "osm",
        "source-layer": "transportation",
        filter: ["in", ["get", "class"], ["literal", ["minor", "service", "tertiary", "track"]]],
        layout: { "line-cap": "round", "line-join": "round" },
        paint: {
          "line-color": c.minor,
          "line-opacity": 0.75,
          "line-width": ["interpolate", ["linear"], ["zoom"], 11, 0.3, 14, 0.8, 18, 3],
        },
      },
      {
        id: "road-major",
        type: "line",
        source: "osm",
        "source-layer": "transportation",
        filter: ["in", ["get", "class"], ["literal", ["primary", "secondary", "trunk"]]],
        layout: { "line-cap": "round", "line-join": "round" },
        paint: {
          "line-color": c.major,
          "line-width": ["interpolate", ["linear"], ["zoom"], 9, 0.6, 13, 1.6, 18, 6],
        },
      },
      {
        id: "road-motorway",
        type: "line",
        source: "osm",
        "source-layer": "transportation",
        filter: ["==", ["get", "class"], "motorway"],
        layout: { "line-cap": "round", "line-join": "round" },
        paint: {
          "line-color": c.motorway,
          "line-width": ["interpolate", ["linear"], ["zoom"], 8, 0.8, 13, 2.2, 18, 7],
        },
      },
      {
        id: "water-name",
        type: "symbol",
        source: "osm",
        "source-layer": "water_name",
        layout: {
          "text-field": ["coalesce", ["get", "name:en"], ["get", "name"]],
          "text-font": FONT_ITALIC,
          "text-size": 13,
          "text-letter-spacing": 0.3,
        },
        paint: { "text-color": c.waterLabel, "text-halo-color": c.halo, "text-halo-width": 1 },
      },
      {
        id: "road-name",
        type: "symbol",
        source: "osm",
        "source-layer": "transportation_name",
        minzoom: 14,
        layout: {
          "symbol-placement": "line",
          "text-field": ["coalesce", ["get", "name:en"], ["get", "name"]],
          "text-font": FONT,
          "text-size": 11,
        },
        paint: { "text-color": c.labelSoft, "text-halo-color": c.halo, "text-halo-width": 1.2 },
      },
      {
        id: "place-neighbourhood",
        type: "symbol",
        source: "osm",
        "source-layer": "place",
        minzoom: 12,
        filter: ["in", ["get", "class"], ["literal", ["suburb", "neighbourhood", "quarter"]]],
        layout: {
          "text-field": ["upcase", ["coalesce", ["get", "name:en"], ["get", "name"]]],
          "text-font": FONT,
          "text-size": 11,
          "text-letter-spacing": 0.15,
        },
        paint: { "text-color": c.labelSoft, "text-halo-color": c.halo, "text-halo-width": 1.2 },
      },
      {
        id: "place-town",
        type: "symbol",
        source: "osm",
        "source-layer": "place",
        filter: ["in", ["get", "class"], ["literal", ["city", "town"]]],
        layout: {
          "text-field": ["upcase", ["coalesce", ["get", "name:en"], ["get", "name"]]],
          "text-font": FONT_BOLD,
          "text-size": ["interpolate", ["linear"], ["zoom"], 8, 12, 12, 16],
          "text-letter-spacing": 0.25,
        },
        paint: { "text-color": c.label, "text-halo-color": c.halo, "text-halo-width": 1.5 },
      },
      /* ---- places ---- */
      {
        id: "clusters",
        type: "circle",
        source: "places",
        filter: ["has", "point_count"],
        paint: {
          "circle-color": u.cluster,
          "circle-stroke-color": u.stroke,
          "circle-stroke-width": 2,
          "circle-radius": ["step", ["get", "point_count"], 15, 8, 19, 20, 24],
        },
      },
      {
        id: "cluster-count",
        type: "symbol",
        source: "places",
        filter: ["has", "point_count"],
        layout: { "text-field": ["get", "point_count_abbreviated"], "text-font": FONT_BOLD, "text-size": 13, "text-allow-overlap": true },
        paint: { "text-color": u.clusterText },
      },
      {
        id: "pin-ring",
        type: "circle",
        source: "places",
        filter: ["==", ["get", "id"], selected ?? "__none__"],
        paint: { "circle-radius": 15, "circle-color": "rgba(0,0,0,0)", "circle-stroke-color": u.ring, "circle-stroke-width": 3 },
      },
      {
        id: "pins",
        type: "circle",
        source: "places",
        filter: ["!", ["has", "point_count"]],
        paint: {
          "circle-color": ["match", ["get", "layer"], "must-visit", ink["must-visit"], "hidden-gems", ink["hidden-gems"], "food", ink.food, "culture", ink.culture, ink.cinema],
          "circle-radius": ["interpolate", ["linear"], ["zoom"], 10, 6, 15, 9],
          "circle-stroke-color": u.stroke,
          "circle-stroke-width": 2,
        },
      },
    ],
  };
}
