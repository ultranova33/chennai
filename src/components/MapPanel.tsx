"use client";

import dynamic from "next/dynamic";

// MapLibre touches `window` at import time — client only.
const CityMap = dynamic(() => import("./CityMap"), { ssr: false });

export default function MapPanel() {
  return <CityMap />;
}
