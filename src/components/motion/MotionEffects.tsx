"use client";

import { useTheme } from "@/components/theme/themeStore";
import { DUR, EASE, MQ, ScrollTrigger, gsap, useGSAP } from "@/lib/motion";

/**
 * Page-wide GSAP effects, opted into with a `data-gsap` attribute so section
 * components stay plain markup:
 *
 * - `image`: the frame wipes open from its middle while the picture settles from
 *   a slight zoom, once, as it scrolls into view
 * - `parallax`: the picture drifts a little slower than the page (desktop only)
 * - `magnetic`: a button leans towards the pointer (fine pointers only)
 *
 * The picture moves through the CSS `scale` and `translate` properties (via
 * custom properties), so its own hover zoom on `transform` keeps working.
 */
export function MotionEffects() {
  // sections change markup between colour variants, so effects are rebuilt then
  const theme = useTheme();

  useGSAP(
    () => {
      const mm = gsap.matchMedia();

      mm.add(MQ.motion, () => {
        gsap.utils.toArray<HTMLElement>('[data-gsap~="image"]').forEach((frame) => {
          const radius = getComputedStyle(frame).borderRadius || "0px";
          gsap.fromTo(
            frame,
            { clipPath: `inset(14% 7% 14% 7% round ${radius})`, "--img-scale": 1.22 },
            {
              clipPath: `inset(0% 0% 0% 0% round ${radius})`,
              "--img-scale": 1,
              duration: DUR.image,
              ease: EASE.out,
              scrollTrigger: { trigger: frame, start: "top 88%", once: true },
              clearProps: "clipPath",
            },
          );
        });
      });

      mm.add(MQ.desktop, () => {
        gsap.utils.toArray<HTMLElement>('[data-gsap~="parallax"]').forEach((frame) => {
          gsap.set(frame, { "--img-zoom": 1.12 });
          gsap.fromTo(
            frame,
            { "--img-y": "-5%" },
            { "--img-y": "5%", ease: "none", scrollTrigger: { trigger: frame, start: "top bottom", end: "bottom top", scrub: 0.6 } },
          );
        });
      });

      mm.add(MQ.fine, () => {
        const off: (() => void)[] = [];
        gsap.utils.toArray<HTMLElement>("[data-magnetic]").forEach((btn) => {
          const x = gsap.quickTo(btn, "x", { duration: 0.6, ease: EASE.follow });
          const y = gsap.quickTo(btn, "y", { duration: 0.6, ease: EASE.follow });
          const move = (e: PointerEvent) => {
            const r = btn.getBoundingClientRect();
            x((e.clientX - (r.left + r.width / 2)) * 0.22);
            y((e.clientY - (r.top + r.height / 2)) * 0.3);
          };
          const leave = () => {
            x(0);
            y(0);
          };
          btn.addEventListener("pointermove", move);
          btn.addEventListener("pointerleave", leave);
          off.push(() => {
            btn.removeEventListener("pointermove", move);
            btn.removeEventListener("pointerleave", leave);
            gsap.set(btn, { clearProps: "x,y" });
          });
        });
        return () => off.forEach((f) => f());
      });

      return () => mm.revert();
    },
    { dependencies: [theme], revertOnUpdate: true },
  );

  // A refresh opens on the hero. The browser would otherwise restore the old
  // scroll position before the pinned sections have grown to full height, and
  // land part-way down the page. A link to a section (#pricing) lands on it once
  // the page has settled.
  useGSAP(() => {
    ScrollTrigger.clearScrollMemory("manual");
    const id = decodeURIComponent(window.location.hash.slice(1));
    if (!id) {
      window.scrollTo(0, 0);
      return;
    }
    // the page is still growing, so jump to the section once it has settled
    const t = window.setTimeout(() => document.getElementById(id)?.scrollIntoView({ behavior: "instant" }), 450);
    return () => window.clearTimeout(t);
  });

  // Several sections size themselves after mount (pinned sliders, the 3D story),
  // which moves everything below them: re-measure the triggers when the page grows.
  useGSAP(() => {
    let t = 0;
    const ro = new ResizeObserver(() => {
      window.clearTimeout(t);
      t = window.setTimeout(() => ScrollTrigger.refresh(), 150);
    });
    ro.observe(document.body);
    return () => {
      window.clearTimeout(t);
      ro.disconnect();
    };
  });

  return null;
}
