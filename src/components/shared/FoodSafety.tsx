"use client";

import { useId } from "react";
import Image from "next/image";
import { IMG } from "@/lib/images";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { Reveal } from "@/components/ui/Reveal";
import { useCycle } from "@/components/shared/useCycle";

const GAUGES = [
  { label: "Fridge 1", value: "3°C", range: "≤ 5°C", f: 0.62 },
  { label: "Freezer", value: "−19°C", range: "≤ −18°C", f: 0.86 },
  { label: "Hot hold", value: "65°C", range: "≥ 63°C", f: 0.74 },
];
const CHIPS = ["Temperature logs", "Daily checks", "Logs & reports"];
const L = 157.1; // length of the half-circle arc below

function Gauge({ g, on }: { g: (typeof GAUGES)[number]; on: boolean }) {
  // React ids hold characters that url(#...) does not accept
  const grad = `gauge-${useId().replace(/[^a-zA-Z0-9]/g, "")}`;
  return (
    <div
      className="rounded-[22px] border p-3.5 transition-all duration-700 sm:p-5"
      style={{
        borderColor: on ? "color-mix(in srgb,var(--orange) 50%,transparent)" : "rgba(255,255,255,.1)",
        background: on ? "rgba(255,255,255,.06)" : "rgba(255,255,255,.03)",
        transform: on ? "translateY(-6px)" : "none",
      }}
    >
      <svg viewBox="0 0 120 66" className="w-full" aria-hidden>
        {/* flat orange unless the variant sets the two ends (variant 2 fades it into violet) */}
        <defs>
          <linearGradient id={grad} gradientUnits="userSpaceOnUse" x1="10" y1="0" x2="110" y2="0">
            <stop offset="0" stopColor="var(--grad-start, var(--orange))" />
            <stop offset="0.45" stopColor="var(--orange)" />
            <stop offset="0.64" stopColor="var(--grad-m1, var(--orange))" />
            <stop offset="0.82" stopColor="var(--grad-m2, var(--orange))" />
            <stop offset="1" stopColor="var(--grad-end, var(--orange))" />
          </linearGradient>
        </defs>
        <path d="M10 60 A50 50 0 0 1 110 60" fill="none" stroke="rgba(255,255,255,.12)" strokeWidth="8" strokeLinecap="round" />
        <path
          key={on ? "on" : "off"}
          d="M10 60 A50 50 0 0 1 110 60"
          fill="none"
          stroke={`url(#${grad})`}
          strokeWidth="8"
          strokeLinecap="round"
          strokeDasharray={L}
          strokeDashoffset={L * (1 - g.f)}
          className={on ? "arc-in" : ""}
          style={{ "--len": L } as React.CSSProperties}
        />
      </svg>
      <p className="font-display -mt-5 text-center text-[22px] font-semibold text-white tabular-nums sm:-mt-6 sm:text-[26px]">{g.value}</p>
      <p className="mt-1 text-center text-[12px] text-white/55">{g.label}</p>
      <p className="mt-2 hidden items-center justify-center gap-1.5 text-[11px] text-white/40 sm:flex">
        <span className="grid h-3.5 w-3.5 place-items-center rounded-full bg-orange">
          <svg width="8" height="8" viewBox="0 0 24 24" fill="none" stroke="var(--on-accent)" strokeWidth="3.6" strokeLinecap="round" strokeLinejoin="round"><path d="M20 6 9 17l-5-5" /></svg>
        </span>
        In range · {g.range}
      </p>
    </div>
  );
}

/** Dark kitchen, live temperatures. The checks you used to write down. */
export function FoodSafety({ label = true }: { label?: boolean }) {
  const [active, setActive] = useCycle(GAUGES.length, 2200);

  return (
    <section id="food-safety" className="bg-ink py-20 text-white md:py-28 lg:py-36">
      <div className="container-x">
        <div className="grid items-center gap-12 lg:grid-cols-[0.85fr_1.15fr] lg:gap-16">
          <div>
            <SectionHeading
              eyebrow={label ? "Food & Safety" : undefined}
              title={
                <>
                  Food safety compliance,{" "}
                  <span className="text-white/45">without the paperwork.</span>
                </>
              }
              lede="Temperatures and daily checks logged in seconds, ready when the inspector walks in."
              tone="dark"
            />
            <Reveal className="mt-14 lg:mt-16" delay={100}>
              <ul className="reveal-group stagger-fast flex flex-wrap gap-2">
                {CHIPS.map((c) => (
                  <li key={c} className="rounded-full border border-white/15 px-3.5 py-1.5 text-[12.5px] text-white/75">{c}</li>
                ))}
              </ul>
              <a href="https://www.shopcube.co.uk/tempcheck" data-magnetic className="btn btn-white btn-sm mt-8">
                Explore Food &amp; Safety
              </a>
            </Reveal>
          </div>

          <Reveal delay={120}>
            <div className="relative">
              <div data-gsap="image parallax" className="tile relative h-[260px] sm:h-[320px]">
                <Image src={IMG.kitchenCompliance} alt="Two chefs in a commercial kitchen going through checks on a tablet" fill sizes="(min-width:1024px) 55vw, 130vw" className="object-cover object-[70%_50%]" />
                <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent" />
                <span className="absolute left-5 top-5 rounded-full bg-white/15 px-3 py-1.5 text-[11.5px] font-medium text-white backdrop-blur">Kitchen · 07:58</span>
                <span className="absolute bottom-5 right-5 inline-flex items-center gap-2 rounded-full bg-white px-3.5 py-2 text-[12px] font-medium text-ink">
                  <span className="relative grid h-5 w-5 place-items-center">
                    <svg viewBox="0 0 24 24" className="absolute inset-0 drop-shadow-[0_1px_1.5px_rgba(160,80,0,.35)]" aria-hidden>
                      <circle cx="12" cy="12" r="11" fill="#ff8a0a" />
                      <path d="M7.6 12.4l3 3 5.8-6.2" fill="none" stroke="#fff" strokeWidth="2.6" strokeLinecap="round" strokeLinejoin="round" />
                    </svg>
                  </span>
                  12 of 12 checks done
                </span>
              </div>
              <div className="reveal-group stagger-fast mt-4 grid grid-cols-3 gap-3 sm:gap-4">
                {GAUGES.map((g, i) => (
                  <div key={g.label} onMouseEnter={() => setActive(i)}>
                    <Gauge g={g} on={i === active} />
                  </div>
                ))}
              </div>
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
