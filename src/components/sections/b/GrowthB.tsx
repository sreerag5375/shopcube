"use client";

import { useEffect, useRef } from "react";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { Reveal } from "@/components/ui/Reveal";
import { useCycle } from "./useCycle";

const JOURNEY = [
  { tag: "Customer directory", title: "First visit", text: "A new customer orders and pays. They are added to your customer directory." },
  { tag: "Loyalty", title: "Joins loyalty", text: "They earn points on the visit and opt in to hear from you." },
  { tag: "Marketing", title: "Hears from you", text: "A well-timed message brings them back for something new." },
  { tag: "Gift cards", title: "Shares the experience", text: "They send a gift card to a friend, who becomes a customer too." },
  { tag: "Returning customers", title: "Keeps returning", text: "Visits, preferences and spend build a clearer picture of your regulars." },
];

const CX = 300;
const CY = 300;
const R = 215;
const angleOf = (i: number) => -Math.PI / 2 + (i * 2 * Math.PI) / JOURNEY.length;

function Loop({ active }: { active: number }) {
  const dot = useRef<SVGGElement>(null);
  const angle = useRef(angleOf(0));
  const turns = useRef(0);

  // Glide the customer dot around the loop (always forwards) to the active node.
  useEffect(() => {
    let raf = 0;
    let last = performance.now();
    const base = angleOf(active) + turns.current * Math.PI * 2;
    const target = base < angle.current - 0.01 ? base + Math.PI * 2 : base;
    if (target >= angle.current + Math.PI * 2 - 0.01) turns.current += 1;
    const step = (now: number) => {
      const dt = Math.min((now - last) / 1000, 0.05);
      last = now;
      angle.current += (target - angle.current) * Math.min(1, dt * 4.5);
      const g = dot.current;
      if (g) g.setAttribute("transform", `translate(${CX + Math.cos(angle.current) * R} ${CY + Math.sin(angle.current) * R})`);
      if (Math.abs(target - angle.current) > 0.002) raf = requestAnimationFrame(step);
    };
    raf = requestAnimationFrame(step);
    return () => cancelAnimationFrame(raf);
  }, [active]);

  const j = JOURNEY[active];
  return (
    <svg viewBox="-90 -10 780 620" className="h-auto w-full max-w-[620px]" role="img" aria-label="A customer's journey loops from first visit to returning regular">
      <circle cx={CX} cy={CY} r={R} fill="none" stroke="#1c1c1c" strokeOpacity="0.12" strokeWidth="2" />
      <circle cx={CX} cy={CY} r={R} fill="none" stroke="#ff4000" strokeOpacity="0.35" strokeWidth="2" strokeDasharray="4 10" className="orbit" style={{ transformOrigin: "300px 300px", "--orbit-dur": "80s" } as React.CSSProperties} />
      {JOURNEY.map((s, i) => {
        const ang = angleOf(i);
        const x = CX + Math.cos(ang) * R;
        const y = CY + Math.sin(ang) * R;
        const on = i === active;
        const lx = CX + Math.cos(ang) * (R + 44);
        const ly = CY + Math.sin(ang) * (R + 44);
        const anchor = Math.abs(Math.cos(ang)) < 0.2 ? "middle" : Math.cos(ang) > 0 ? "start" : "end";
        return (
          <g key={s.title}>
            <circle cx={x} cy={y} r={on ? 20 : 14} fill={on ? "#ff4000" : "#ffffff"} stroke={on ? "#ff4000" : "#1c1c1c"} strokeOpacity={on ? 1 : 0.2} strokeWidth="2" style={{ transition: "r .5s ease, fill .5s ease" }} />
            <text x={x} y={y + 4} textAnchor="middle" fontSize="11" fontWeight="600" fill={on ? "#ffffff" : "#1c1c1c"} fontFamily="var(--font-geist)">
              {i + 1}
            </text>
            <text x={lx} y={ly + 4} textAnchor={anchor} fontSize="13" fontWeight="500" fill="#1c1c1c" fillOpacity={on ? 1 : 0.5} fontFamily="var(--font-geist)" style={{ transition: "fill-opacity .5s ease" }}>
              {s.title}
            </text>
          </g>
        );
      })}
      {/* the customer */}
      <g ref={dot} transform={`translate(${CX} ${CY - R})`}>
        <circle r="30" fill="#ff4000" fillOpacity="0.18" className="soft-pulse" style={{ transformOrigin: "0 0" }} />
        <circle r="9" fill="#1c1c1c" stroke="#ffffff" strokeWidth="3" />
      </g>
      {/* centre copy */}
      <foreignObject x={CX - 150} y={CY - 110} width="300" height="220">
        <div key={active} className="stage-swap flex h-full flex-col items-center justify-center text-center">
          <span className="label-caps text-orange">{j.tag}</span>
          <span className="font-display heading-tight mt-3 text-[26px] font-semibold text-ink">{j.title}</span>
          <span className="mt-3 text-[14px] leading-relaxed text-muted">{j.text}</span>
        </div>
      </foreignObject>
    </svg>
  );
}

/** Variant 02: the customer journey as a loop with a customer travelling around it. */
export function GrowthB() {
  const [active, setActive] = useCycle(JOURNEY.length, 2600);
  return (
    <section id="solutions" className="overflow-hidden py-28 lg:py-36">
      <div className="container-x">
        <div className="grid items-center gap-12 lg:grid-cols-[1fr_1.1fr] lg:gap-16">
          <div>
            <SectionHeading
              eyebrow="Customer relationships"
              title="Turn great experiences into lasting relationships."
              lede="One customer record follows every visit, so loyalty, marketing and gift cards work from the same picture of who your customers are."
            />
            <Reveal className="mt-10 flex flex-wrap gap-2" delay={100}>
              {JOURNEY.map((s, i) => (
                <button
                  key={s.title}
                  type="button"
                  onClick={() => setActive(i)}
                  className={`rounded-full px-4 py-2 text-[13px] font-medium transition-colors ${i === active ? "bg-ink text-white" : "border border-ink/10 bg-white text-ink/70 hover:bg-surface"}`}
                >
                  {s.tag}
                </button>
              ))}
            </Reveal>
          </div>
          <Reveal className="flex justify-center" delay={140}>
            <Loop active={active} />
          </Reveal>
        </div>
      </div>
    </section>
  );
}
