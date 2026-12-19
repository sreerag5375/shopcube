"use client";

import { useSyncExternalStore } from "react";

export type ThemeId = "1" | "2" | "4";

/**
 * The colour versions of the site. Page colours live in globals.css under
 * `html[data-theme]`; only what the 3D scene and the switch need is repeated
 * here, because WebGL materials cannot read CSS variables.
 */
export const THEMES: Record<ThemeId, { hint: string; path: string; hub: string; node: string; swatch: [string, string] }> = {
  "1": { hint: "Current colours", path: "#ff4000", hub: "#ff4000", node: "#ff4000", swatch: ["#ff4000", "#1c1c1c"] },
  "2": { hint: "Logo orange with violet buttons", path: "#ff8a0a", hub: "#7b22ff", node: "#7b22ff", swatch: ["#ff8a0a", "#1c1c1c"] },
  // logo violet and orange, with glowing backgrounds
  "4": { hint: "Logo colours with soft glows", path: "#7b22ff", hub: "#7b22ff", node: "#ff8a0a", swatch: ["#c9a7ff", "#ffc98a"] },
};

const KEY = "shopcube-theme";
let current: ThemeId = "1";
let ready = false;
const listeners = new Set<() => void>();

const isTheme = (v: string | null): v is ThemeId => v !== null && v in THEMES;

function init() {
  if (ready || typeof window === "undefined") return;
  ready = true;
  const q = new URLSearchParams(window.location.search).get("v");
  if (isTheme(q)) current = q;
  else {
    try {
      const stored = window.localStorage.getItem(KEY);
      if (isTheme(stored)) current = stored;
    } catch {
      /* storage unavailable: stay on the first theme */
    }
  }
}

function subscribe(l: () => void) {
  listeners.add(l);
  return () => {
    listeners.delete(l);
  };
}

/** Switches theme, remembers it, and puts it in the address so it can be shared. */
export function setTheme(v: ThemeId) {
  init();
  if (v === current) return;
  current = v;
  try {
    window.localStorage.setItem(KEY, v);
  } catch {
    /* storage unavailable: keep the in-memory value */
  }
  const url = new URL(window.location.href);
  url.searchParams.set("v", v);
  window.history.replaceState(null, "", url);
  listeners.forEach((l) => l());
}

export function useTheme(): ThemeId {
  return useSyncExternalStore(
    subscribe,
    () => {
      init();
      return current;
    },
    () => "1",
  );
}

/** Accent colours for the 3D scene. */
export function useAccent() {
  return THEMES[useTheme()];
}
