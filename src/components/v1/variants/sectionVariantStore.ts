"use client";

import { useSyncExternalStore } from "react";

export type SectionVariant = "a" | "b" | "c";

const KEY = "shopcube-section-variants";
let map: Record<string, SectionVariant> = {};
let ready = false;
const listeners = new Set<() => void>();

const isVariant = (v: unknown): v is SectionVariant => v === "a" || v === "b" || v === "c";

function init() {
  if (ready || typeof window === "undefined") return;
  ready = true;
  try {
    const stored: unknown = JSON.parse(window.localStorage.getItem(KEY) ?? "{}");
    if (stored && typeof stored === "object") {
      for (const [k, v] of Object.entries(stored)) if (isVariant(v)) map[k] = v;
    }
  } catch {
    /* nothing stored yet */
  }
  // ?sv=how-it-works:b,roles:c
  const q = new URLSearchParams(window.location.search).get("sv");
  if (q) {
    for (const part of q.split(",")) {
      const [k, v] = part.split(":");
      if (k && isVariant(v)) map[k] = v;
    }
  }
}

function subscribe(l: () => void) {
  listeners.add(l);
  return () => {
    listeners.delete(l);
  };
}

export function setSectionVariant(id: string, v: SectionVariant) {
  init();
  if ((map[id] ?? "a") === v) return;
  map = { ...map, [id]: v };
  try {
    window.localStorage.setItem(KEY, JSON.stringify(map));
    const url = new URL(window.location.href);
    const sv = Object.entries(map)
      .filter(([, x]) => x !== "a")
      .map(([k, x]) => `${k}:${x}`)
      .join(",");
    if (sv) url.searchParams.set("sv", sv);
    else url.searchParams.delete("sv");
    window.history.replaceState(null, "", url);
  } catch {
    /* storage unavailable: keep the in-memory value */
  }
  listeners.forEach((l) => l());
}

/** Which layout a section is showing. Each section remembers its own. */
export function useSectionVariant(id: string): SectionVariant {
  return useSyncExternalStore(
    subscribe,
    () => {
      init();
      return map[id] ?? "a";
    },
    () => "a",
  );
}
