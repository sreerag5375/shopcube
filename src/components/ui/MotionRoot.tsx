"use client";

import { useEffect } from "react";

const SEL = ".reveal:not(.is-visible), .reveal-group:not(.is-visible)";

/**
 * One observer for the whole page. Anything carrying `reveal` or
 * `reveal-group` is marked visible the first time it scrolls into view —
 * including markup React adds later, such as an expanded FAQ list.
 */
export function MotionRoot() {
  useEffect(() => {
    const still = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const io = new IntersectionObserver(
      (entries) => {
        for (const e of entries) {
          if (!e.isIntersecting) continue;
          e.target.classList.add("is-visible");
          io.unobserve(e.target);
        }
      },
      { threshold: 0.08, rootMargin: "0px 0px -6% 0px" },
    );

    let raf = 0;
    const scan = () => {
      raf = 0;
      for (const el of document.querySelectorAll(SEL)) {
        if (still) el.classList.add("is-visible");
        else io.observe(el);
      }
    };
    scan();

    // new nodes arrive as sections swap their contents
    const mo = new MutationObserver(() => {
      if (!raf) raf = requestAnimationFrame(scan);
    });
    mo.observe(document.body, { childList: true, subtree: true });

    return () => {
      mo.disconnect();
      io.disconnect();
      if (raf) cancelAnimationFrame(raf);
    };
  }, []);

  return null;
}
