"use client";

import { useSyncExternalStore } from "react";

export type Persona = "anna" | "akka";
type Pending = { id: number; text: string };
type State = {
  open: boolean;
  persona: Persona;
  pending: Pending | null;
  /** has the visitor picked a guide during this page load (resets on every refresh) */
  chosen: boolean;
  /** is the "who should show you around?" chooser on screen */
  chooser: boolean;
};

const KEY = "chennai-persona";
// Server render assumes a guide is chosen, so the chooser never flashes before hydration.
const SERVER: State = { open: false, persona: "akka", pending: null, chosen: true, chooser: false };

let state: State = SERVER;
let loaded = false;
const listeners = new Set<() => void>();

function load() {
  if (loaded || typeof window === "undefined") return;
  loaded = true;
  let p: string | null = null;
  try {
    p = localStorage.getItem(KEY);
  } catch {}
  // The chooser shows on every page load; the last pick is only remembered as the default.
  state = { ...state, persona: p === "anna" || p === "akka" ? p : state.persona, chosen: false };
}
function set(next: Partial<State>) {
  state = { ...state, ...next };
  listeners.forEach((l) => l());
}

export function useMascot() {
  return useSyncExternalStore(
    (cb) => {
      listeners.add(cb);
      return () => listeners.delete(cb);
    },
    () => {
      load();
      return state;
    },
    () => SERVER,
  );
}

/** Open the chat; optionally send a message as if the user typed it. */
let nextId = 1;
export function openChat(prompt?: string) {
  set({ open: true, pending: prompt ? { id: nextId++, text: prompt } : state.pending });
}
export function closeChat() {
  set({ open: false });
}

/** Pick a guide (remembered on this device) and close the chooser. */
export function setPersona(persona: Persona) {
  try {
    localStorage.setItem(KEY, persona);
  } catch {}
  set({ persona, chosen: true, chooser: false });
}

export function openChooser() {
  set({ chooser: true, open: false });
}

/** Called when the auto-rickshaw intro finishes: once per page load, visitors pick their guide. */
export function introDone() {
  load();
  if (!state.chosen) set({ chooser: true });
}
