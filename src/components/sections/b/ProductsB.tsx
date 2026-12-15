"use client";

import Image from "next/image";
import { useEffect, useRef, useState } from "react";
import { IMG } from "@/lib/images";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { Reveal } from "@/components/ui/Reveal";

const PRODUCTS = [
  { title: "POS terminals", text: "Fast, familiar ordering at the counter.", img: IMG.posTerminal },
  { title: "Handheld devices", text: "Take orders and payments at the table.", img: IMG.handheld },
  { title: "Kitchen displays", text: "Organised tickets, clearer preparation.", img: IMG.kitchenDisplay },
  { title: "Tablets", text: "Flexible stations for any workflow.", img: IMG.tablet },
  { title: "Self-service kiosks", text: "Let customers order at their own pace.", img: IMG.kiosk },
  { title: "Card payment terminals", text: "Tap, chip and contactless in person.", img: IMG.cardTerminal },
  { title: "Business dashboards", text: "Performance from anywhere.", img: IMG.dashboard },
];

/** Variant 02: a horizontal, snap-scrolling strip of devices with arrow controls. */
export function ProductsB() {
  const strip = useRef<HTMLUListElement>(null);
  const [progress, setProgress] = useState(0);

  useEffect(() => {
    const el = strip.current;
    if (!el) return;
    const onScroll = () => {
      const max = el.scrollWidth - el.clientWidth;
      setProgress(max > 0 ? el.scrollLeft / max : 0);
    };
    el.addEventListener("scroll", onScroll, { passive: true });
    return () => el.removeEventListener("scroll", onScroll);
  }, []);

  const go = (dir: 1 | -1) => {
    const el = strip.current;
    if (!el) return;
    const card = el.querySelector("li");
    const step = card ? card.getBoundingClientRect().width + 20 : 360;
    el.scrollBy({ left: dir * step, behavior: "smooth" });
  };

  return (
    <section id="hardware" className="overflow-hidden py-28 lg:py-36">
      <div className="container-x">
        <div className="flex flex-col gap-8 lg:flex-row lg:items-end lg:justify-between">
          <SectionHeading
            eyebrow="Product experience"
            title="Technology designed around the way your business works."
            lede="Every device runs the same connected platform, so an order placed anywhere is visible everywhere it needs to be."
          />
          <div className="flex items-center gap-3">
            <button type="button" onClick={() => go(-1)} aria-label="Previous devices" className="grid h-12 w-12 place-items-center rounded-full border border-ink/12 bg-white text-ink transition-colors hover:bg-ink hover:text-white">
              <Arrow dir="left" />
            </button>
            <button type="button" onClick={() => go(1)} aria-label="Next devices" className="grid h-12 w-12 place-items-center rounded-full border border-ink/12 bg-white text-ink transition-colors hover:bg-ink hover:text-white">
              <Arrow dir="right" />
            </button>
          </div>
        </div>
      </div>

      <Reveal className="relative mt-14">
        <ul
          ref={strip}
          className="no-scrollbar flex snap-x snap-mandatory gap-5 overflow-x-auto px-[max(20px,calc((100vw-1200px)/2+20px))] pb-2"
          style={{ scrollPaddingLeft: "max(20px, calc((100vw - 1200px) / 2 + 20px))" }}
        >
          {PRODUCTS.map((p, i) => (
            <li key={p.title} className="tile group relative aspect-[4/5] w-[280px] shrink-0 snap-start sm:w-[340px]">
              <Image src={p.img} alt={p.title} fill sizes="340px" className="object-cover" />
              <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-black/75 via-black/25 to-transparent p-6 pt-20">
                <span className="font-display text-[12px] font-semibold text-white/70">0{i + 1}</span>
                <h3 className="font-display mt-1 text-[22px] font-semibold tracking-[-0.015em] text-white">{p.title}</h3>
                <p className="mt-1 text-[13.5px] text-white/80">{p.text}</p>
              </div>
            </li>
          ))}
          <li className="w-[max(20px,calc((100vw-1200px)/2))] shrink-0" aria-hidden />
        </ul>
      </Reveal>

      <div className="container-x mt-8 flex items-center justify-between gap-6">
        <div className="h-[2px] w-full max-w-[320px] overflow-hidden rounded-full bg-ink/10">
          <div className="h-full bg-orange" style={{ width: `${18 + progress * 82}%`, transition: "width .25s ease" }} />
        </div>
        <p className="text-[12.5px] text-muted">Placeholder imagery, to be replaced with ShopCube hardware.</p>
      </div>
    </section>
  );
}

function Arrow({ dir }: { dir: "left" | "right" }) {
  return (
    <svg width="16" height="16" viewBox="0 0 16 16" fill="none" aria-hidden style={{ transform: dir === "left" ? "scaleX(-1)" : undefined }}>
      <path d="M2 8h11M8.5 3.5 13 8l-4.5 4.5" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}
