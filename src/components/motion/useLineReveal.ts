"use client";

import { type RefObject } from "react";
import { ENTER, DUR, EASE, LINE_STAGGER, MQ, SplitText, gsap, useGSAP } from "@/lib/motion";

type Options = {
  /** play straight away (the hero) instead of when scrolled into view */
  onLoad?: boolean;
  /** seconds to wait before the first line moves */
  delay?: number;
  /** elements that follow the heading in, after its lines */
  follow?: RefObject<HTMLElement | null>;
};

/**
 * Reveals a heading line by line, each line rising out of its own mask, then
 * brings in whatever follows it. The heading is split only while it animates;
 * with reduced motion nothing is split or hidden.
 */
export function useLineReveal(heading: RefObject<HTMLElement | null>, { onLoad = false, delay = 0, follow }: Options = {}) {
  useGSAP(
    () => {
      const el = heading.current;
      if (!el) return;
      const mm = gsap.matchMedia();

      mm.add(MQ.motion, () => {
        const after = follow?.current ? Array.from(follow.current.children) : [];
        if (after.length) gsap.set(after, { autoAlpha: 0, y: 18 });

        const split = SplitText.create(el, {
          type: "lines",
          mask: "lines",
          linesClass: "split-line",
          autoSplit: true,
          onSplit(self) {
            gsap.set(el, { autoAlpha: 1 });
            const tl = gsap.timeline({
              delay,
              scrollTrigger: onLoad ? undefined : { trigger: el, start: ENTER, once: true },
            });
            tl.from(self.lines, { yPercent: 108, duration: DUR.line, ease: EASE.out, stagger: LINE_STAGGER });
            if (after.length) {
              tl.to(after, { autoAlpha: 1, y: 0, duration: DUR.follow, ease: EASE.soft, stagger: 0.08 }, "-=0.85");
            }
            return tl;
          },
        });

        return () => split.revert();
      });

      mm.add(MQ.still, () => {
        gsap.set(el, { autoAlpha: 1 });
      });

      return () => mm.revert();
    },
    { dependencies: [] },
  );
}
