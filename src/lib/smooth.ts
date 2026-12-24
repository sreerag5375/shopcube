import type Lenis from "lenis";

/**
 * The page's smooth scroller, when one is running. Code that scrolls the page
 * itself goes through `glideTo`, so it moves with the same easing as the wheel
 * and falls back to the browser's own scrolling when there is no smooth scroller
 * (touch screens, reduced motion).
 */
let current: Lenis | null = null;

export function setSmooth(l: Lenis | null) {
  current = l;
}

export function glideTo(top: number, instant = false) {
  if (current) current.scrollTo(top, instant ? { immediate: true } : { duration: 1.4 });
  else window.scrollTo({ top, behavior: instant ? "auto" : "smooth" });
}
