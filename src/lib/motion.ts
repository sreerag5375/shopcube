"use client";

import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { SplitText } from "gsap/SplitText";
import { useGSAP } from "@gsap/react";

gsap.registerPlugin(ScrollTrigger, SplitText, useGSAP);

/**
 * One motion language for the whole site. Everything settles on the same long,
 * soft exponential ease, so sections feel related instead of individually tuned.
 */
export const EASE = {
  /** entrances: fast start, long quiet settle */
  out: "expo.out",
  /** content that follows a heading in */
  soft: "power3.out",
  /** things that track the pointer or the scroll */
  follow: "power3.out",
} as const;

export const DUR = {
  line: 1.15,
  follow: 0.9,
  image: 1.4,
} as const;

/** Heading lines arrive one after another, this far apart. */
export const LINE_STAGGER = 0.09;

/** Media queries the effects branch on. */
export const MQ = {
  motion: "(prefers-reduced-motion: no-preference)",
  still: "(prefers-reduced-motion: reduce)",
  desktop: "(min-width: 1024px) and (prefers-reduced-motion: no-preference)",
  fine: "(pointer: fine) and (min-width: 1024px) and (prefers-reduced-motion: no-preference)",
} as const;

/** Scroll position where an entrance starts: the element is well into view. */
export const ENTER = "top 86%";

export { gsap, ScrollTrigger, SplitText, useGSAP };
