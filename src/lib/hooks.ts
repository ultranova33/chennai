"use client";

import { useCallback, useState, useSyncExternalStore } from "react";
import { istNow, type IstNow } from "./time";
import type { LatLng } from "./chat/engine";

/* ───────── IST clock, ticking once a minute (null during SSR so open/closed never mismatches) ───────── */

let now: IstNow | null = null;
const clockListeners = new Set<() => void>();
let timer: number | undefined;

function subscribeClock(cb: () => void) {
  clockListeners.add(cb);
  if (timer === undefined) {
    timer = window.setInterval(() => {
      now = istNow();
      clockListeners.forEach((l) => l());
    }, 60_000);
  }
  return () => {
    clockListeners.delete(cb);
    if (!clockListeners.size && timer !== undefined) {
      window.clearInterval(timer);
      timer = undefined;
    }
  };
}

export function useNow(): IstNow | null {
  return useSyncExternalStore(
    subscribeClock,
    () => (now ??= istNow()),
    () => null,
  );
}

/* ───────── "Near me": asks for location only when the visitor taps ───────── */

export type GeoState = { loc: LatLng | null; status: "idle" | "asking" | "denied" | "ok" };

export function useNearMe() {
  const [state, setState] = useState<GeoState>({ loc: null, status: "idle" });
  const request = useCallback(() => {
    if (!("geolocation" in navigator)) return setState({ loc: null, status: "denied" });
    setState((s) => ({ ...s, status: "asking" }));
    navigator.geolocation.getCurrentPosition(
      (p) => setState({ loc: { lat: p.coords.latitude, lng: p.coords.longitude }, status: "ok" }),
      () => setState({ loc: null, status: "denied" }),
      { enableHighAccuracy: true, timeout: 8000 },
    );
  }, []);
  const clear = useCallback(() => setState({ loc: null, status: "idle" }), []);
  return { ...state, request, clear };
}
