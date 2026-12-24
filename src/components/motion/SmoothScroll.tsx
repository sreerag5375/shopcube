"use client";

import Lenis from "lenis";
import { usePathname } from "next/navigation";
import { useEffect, useRef } from "react";
import { MQ, ScrollTrigger, gsap } from "@/lib/motion";
import { setSmooth } from "@/lib/smooth";

/**
 * Smooth wheel scrolling for the whole site. The page still scrolls natively
 * underneath, so sticky sections, scroll listeners and the 3D story keep working;
 * the wheel just eases to its target instead of stepping. Runs on the same clock
 * as GSAP so scroll-linked motion never lags a frame behind. Touch screens and
 * visitors who ask for reduced motion keep the browser's own scrolling.
 */
export function SmoothScroll() {
  const path = usePathname();
  const lenis = useRef<Lenis | null>(null);

  useEffect(() => {
    if (!window.matchMedia(MQ.fine).matches) return;
    const l = new Lenis({
      lerp: 0.085,
      wheelMultiplier: 1,
      smoothWheel: true,
      // links to a section on the same page glide there too
      anchors: true,
      // menus, text areas and other inner scrollers keep their own scrolling
      allowNestedScroll: true,
      autoRaf: false,
    });
    lenis.current = l;
    setSmooth(l);
    l.on("scroll", ScrollTrigger.update);
    const tick = (time: number) => l.raf(time * 1000);
    gsap.ticker.add(tick);
    gsap.ticker.lagSmoothing(0);
    return () => {
      gsap.ticker.remove(tick);
      l.destroy();
      lenis.current = null;
      setSmooth(null);
    };
  }, []);

  // a new page starts wherever the router put it, with no glide left over from the last one
  useEffect(() => {
    const l = lenis.current;
    if (!l) return;
    l.resize();
    l.scrollTo(window.scrollY, { immediate: true, force: true });
  }, [path]);

  return null;
}
