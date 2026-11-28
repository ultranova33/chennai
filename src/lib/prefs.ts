"use client";

import { useSyncExternalStore } from "react";

/**
 * Tiny external stores for theme + language.
 * The inline script in layout.tsx applies both to <html> before paint;
 * these stores keep React in sync and persist changes.
 */

export type ThemePref = "day" | "night" | "auto";
export type Theme = "day" | "night";
export type Lang = "en" | "ta";

export const THEME_KEY = "chennai-theme";
export const LANG_KEY = "chennai-lang";

/** IST is UTC+5:30. Day = 06:00–17:59 IST. */
export function istTheme(now = new Date()): Theme {
  const ist = new Date(now.getTime() + (now.getTimezoneOffset() + 330) * 60000);
  const h = ist.getHours();
  return h >= 6 && h < 18 ? "day" : "night";
}

const listeners = new Set<() => void>();
const emit = () => listeners.forEach((l) => l());
function subscribe(cb: () => void) {
  listeners.add(cb);
  return () => listeners.delete(cb);
}

function read(key: string): string | null {
  try {
    return localStorage.getItem(key);
  } catch {
    return null;
  }
}
function write(key: string, value: string) {
  try {
    localStorage.setItem(key, value);
  } catch {
    /* private mode — still applies for this page */
  }
}

/* ---------- theme ---------- */

export function getThemePref(): ThemePref {
  const v = read(THEME_KEY);
  return v === "day" || v === "night" ? v : "auto";
}

export function getTheme(): Theme {
  if (typeof document === "undefined") return "day";
  return document.documentElement.dataset.theme === "night" ? "night" : "day";
}

export function setThemePref(pref: ThemePref) {
  write(THEME_KEY, pref);
  document.documentElement.dataset.theme = pref === "auto" ? istTheme() : pref;
  emit();
}

export function useTheme(): Theme {
  return useSyncExternalStore(subscribe, getTheme, () => "day");
}

export function useThemePref(): ThemePref {
  return useSyncExternalStore(subscribe, getThemePref, () => "auto");
}

/* ---------- language ---------- */

export function getLang(): Lang {
  if (typeof document === "undefined") return "en";
  return document.documentElement.lang === "ta" ? "ta" : "en";
}

export function setLang(lang: Lang) {
  write(LANG_KEY, lang);
  document.documentElement.lang = lang;
  emit();
}

export function useLang(): Lang {
  return useSyncExternalStore(subscribe, getLang, () => "en");
}

/** Runs in <head> before paint. Keep in sync with the functions above. */
export const PREFS_SCRIPT = `(function(){try{var d=document.documentElement;var t=localStorage.getItem("${THEME_KEY}");if(t!=="day"&&t!=="night"){var n=new Date();var i=new Date(n.getTime()+(n.getTimezoneOffset()+330)*60000);var h=i.getHours();t=(h>=6&&h<18)?"day":"night"}d.dataset.theme=t;var l=localStorage.getItem("${LANG_KEY}");if(l==="ta")d.lang="ta"}catch(e){}})()`;
