"use client";

import { useEffect, useState } from "react";

/** Auto-advancing index that restarts its timer whenever it is set by hand. */
export function useCycle(length: number, ms: number) {
  const [active, setActive] = useState(0);
  useEffect(() => {
    if (typeof window !== "undefined" && window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const id = window.setInterval(() => setActive((a) => (a + 1) % length), ms);
    return () => window.clearInterval(id);
  }, [active, length, ms]);
  return [active, setActive] as const;
}
