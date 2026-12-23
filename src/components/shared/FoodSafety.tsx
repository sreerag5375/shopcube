"use client";

import { useEffect, useId, useRef, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { IMG } from "@/lib/images";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { Reveal } from "@/components/ui/Reveal";
import { useCycle } from "@/components/shared/useCycle";

const GAUGES = [
  { label: "Fridge 1", value: "3°C", range: "≤ 5°C", f: 0.62 },
  { label: "Freezer", value: "−19°C", range: "≤ −18°C", f: 0.86 },
  { label: "Hot hold", value: "65°C", range: "≥ 63°C", f: 0.74 },
];
/** The three jobs the section is about, in the order they get ticked off. */
const JOBS = ["Temperature logs", "Daily checks", "Reports"];
const L = 157.1; // length of the half-circle arc below
/** The colour of a finished check on the compliance stamp. */
const DONE_GREEN = "#1faa59";
const GRAD = "linear-gradient(120deg, var(--grad-start, var(--orange)), var(--orange) 50%, var(--grad-end, var(--orange)))";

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

/** A round tick: an outline while waiting, filled once done. */
function Tick({ on, size = 18 }: { on: boolean; size?: number }) {
  return (
    <span
      className="grid shrink-0 place-items-center rounded-full transition-all duration-500"
      style={{ width: size, height: size, background: on ? GRAD : "transparent", boxShadow: on ? "none" : "inset 0 0 0 1.5px rgba(255,255,255,.3)" }}
      aria-hidden
    >
      <svg width={size * 0.55} height={size * 0.55} viewBox="0 0 24 24" fill="none" stroke="#fff" strokeWidth="3.4" strokeLinecap="round" strokeLinejoin="round" style={{ opacity: on ? 1 : 0, transition: "opacity .4s" }}>
        <path d="M20 6 9 17l-5-5" />
      </svg>
    </span>
  );
}

/** Counts 0..JOBS.length once the element scrolls into view, one tick at a time. */
function useTicks() {
  const ref = useRef<HTMLDivElement>(null);
  const [done, setDone] = useState(0);
  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const timers: number[] = [];
    const io = new IntersectionObserver(
      ([e]) => {
        if (!e.isIntersecting) return;
        io.disconnect();
        if (reduced) return setDone(JOBS.length);
        JOBS.forEach((_, i) => timers.push(window.setTimeout(() => setDone(i + 1), 500 + i * 650)));
      },
      { threshold: 0.5 },
    );
    io.observe(el);
    return () => {
      io.disconnect();
      timers.forEach(clearTimeout);
    };
  }, []);
  return [ref, done] as const;
}

/** A quiet checklist with hairlines; the badge on the photo signs it off. */
function Checklist({ done }: { done: number }) {
  return (
    <div>
      <ul className="border-t border-white/10">
        {JOBS.map((j, i) => (
          <li key={j} className="flex items-center gap-4 border-b border-white/10 py-3.5">
            <span className="w-6 text-[12px] font-medium text-orange tabular-nums">0{i + 1}</span>
            <span className="font-display flex-1 text-[19px] font-semibold transition-colors duration-500" style={{ color: i < done ? "#fff" : "rgba(255,255,255,.5)" }}>
              {j}
            </span>
            <Tick on={i < done} size={20} />
          </li>
        ))}
      </ul>
    </div>
  );
}

/** How the badge arrives once the checks are done: a small, springy pop. */
function pop(on: boolean): React.CSSProperties {
  return {
    opacity: on ? 1 : 0,
    transform: on ? "scale(1)" : "scale(.6)",
    transition: "opacity .35s ease, transform .55s cubic-bezier(.2,1.6,.4,1)",
  };
}

/** A tick that draws itself once `on`. */
function DrawnTick({ on, size, width = 3, delay = 0.15 }: { on: boolean; size: number; width?: number; delay?: number }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="#fff" strokeWidth={width} strokeLinecap="round" strokeLinejoin="round" aria-hidden>
      <path d="M20 6 9 17l-5-5" pathLength={1} strokeDasharray={1} style={{ strokeDashoffset: on ? 0 : 1, transition: `stroke-dashoffset .45s ease ${delay}s` }} />
    </svg>
  );
}

/** The compliance badge: a frosted glass pill on the photo, with a green safety shield. */
function ComplianceBadge({ on }: { on: boolean }) {
  return (
    <div
      className="flex items-center gap-2.5 rounded-full border border-white/25 bg-black/30 py-1.5 pl-2.5 pr-4 text-white backdrop-blur-md"
      style={pop(on)}
      role="img"
      aria-label="Compliant, all checks complete"
    >
      <span className="relative grid h-8 w-7 place-items-center">
        <svg width="28" height="32" viewBox="0 0 62 70" className="absolute inset-0" aria-hidden>
          <path d="M31 2 57 11v20c0 18-11.5 30-26 37C16.5 61 5 49 5 31V11L31 2Z" fill={DONE_GREEN} />
        </svg>
        <span className="relative -mt-0.5">
          <DrawnTick on={on} size={14} width={3.6} />
        </span>
      </span>
      <span className="text-[13.5px] font-semibold">Compliant</span>
      <span className="h-3.5 w-px bg-white/30" />
      <span className="text-[12.5px] text-white/80">All checks complete</span>
    </div>
  );
}

/* ------------------------------------------------------------------ section */

/** Dark kitchen, live temperatures. The checks you used to write down. */
export function FoodSafety({ label = true }: { label?: boolean }) {
  const [active, setActive] = useCycle(GAUGES.length, 2200);
  const [ticksRef, done] = useTicks();
  const all = done >= JOBS.length;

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
              tone="dark"
            />
            <Reveal className="mt-12 lg:mt-14" delay={100}>
              <div ref={ticksRef}>
                <Checklist done={done} />
              </div>
              <Link href="/tempcheck" data-magnetic className="btn btn-white btn-sm mt-10">
                Explore Food &amp; Safety
              </Link>
            </Reveal>
          </div>

          <Reveal delay={120}>
            <div className="relative">
              <div data-gsap="image parallax" className="tile relative h-[260px] sm:h-[320px]">
                <Image src={IMG.kitchenCompliance} alt="Two chefs in a commercial kitchen going through checks on a tablet" fill sizes="(min-width:1024px) 55vw, 130vw" className="object-cover object-[70%_50%]" />
                <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent" />
              </div>
              {/* the day's checks, stamped once all three are done; kept outside the photo so its
                  scroll zoom and rounded crop never cut the stamp off */}
              {/* the day's checks, signed off once all three are done; kept outside the photo so
                  its scroll zoom and rounded crop never cut the badge off */}
              <div className="absolute right-5 top-[198px] z-[2] sm:top-[258px]">
                <ComplianceBadge on={all} />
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
