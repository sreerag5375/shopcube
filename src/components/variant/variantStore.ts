"use client";

import { useSyncExternalStore } from "react";

export type Variant = "a" | "b";

const KEY = "shopcube-variant";
let current: Variant = "a";
let initialised = false;
const listeners = new Set<() => void>();

function init() {
  if (initialised || typeof window === "undefined") return;
  initialised = true;
  const q = new URLSearchParams(window.location.search).get("variant");
  const stored = window.localStorage.getItem(KEY);
  current = q === "b" || (q !== "a" && stored === "b") ? "b" : "a";
}

function subscribe(l: () => void) {
  listeners.add(l);
  return () => {
    listeners.delete(l);
  };
}

export function setVariant(v: Variant) {
  init();
  if (v === current) return;
  current = v;
  try {
    window.localStorage.setItem(KEY, v);
    const url = new URL(window.location.href);
    url.searchParams.set("variant", v);
    window.history.replaceState(null, "", url);
  } catch {
    /* storage unavailable: keep the in-memory value */
  }
  listeners.forEach((l) => l());
}

/** Active design variant: "a" (editorial list, daylight) or "b" (stage card, golden hour). */
export function useVariant(): Variant {
  return useSyncExternalStore(
    subscribe,
    () => {
      init();
      return current;
    },
    () => "a",
  );
}
