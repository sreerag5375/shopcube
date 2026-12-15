"use client";

import { useSyncExternalStore } from "react";

type Listener = () => void;

/**
 * A tiny external store for the scroll timeline so the DOM overlays and the
 * WebGL scene read the same value without re-rendering React on every frame.
 */
const state = { t: 0, progress: 0 };
const listeners = new Set<Listener>();

export const progressStore = {
  get: () => state,
  set(t: number, progress: number) {
    if (state.t === t) return;
    state.t = t;
    state.progress = progress;
    listeners.forEach((l) => l());
  },
  subscribe(l: Listener) {
    listeners.add(l);
    return () => {
      listeners.delete(l);
    };
  },
};

/** Subscribe to a derived, coarse value (e.g. active stage index) to limit renders. */
export function useDerivedProgress<T>(selector: (t: number) => T): T {
  return useSyncExternalStore(
    progressStore.subscribe,
    () => selector(state.t),
    () => selector(0),
  );
}

export const clamp01 = (v: number) => Math.min(1, Math.max(0, v));
export const smoothstep = (a: number, b: number, v: number) => {
  const x = clamp01((v - a) / (b - a));
  return x * x * (3 - 2 * x);
};
