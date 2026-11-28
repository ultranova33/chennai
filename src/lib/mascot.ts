"use client";

import { useSyncExternalStore } from "react";

export type Persona = "anna" | "akka";
type Pending = { id: number; text: string };
type State = { open: boolean; persona: Persona; pending: Pending | null };

const KEY = "chennai-persona";
const SERVER: State = { open: false, persona: "akka", pending: null };

let state: State = SERVER;
let loaded = false;
const listeners = new Set<() => void>();

function load() {
  if (loaded || typeof window === "undefined") return;
  loaded = true;
  try {
    const p = localStorage.getItem(KEY);
    if (p === "anna" || p === "akka") state = { ...state, persona: p };
  } catch {}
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
export function setPersona(persona: Persona) {
  try {
    localStorage.setItem(KEY, persona);
  } catch {}
  set({ persona });
}
