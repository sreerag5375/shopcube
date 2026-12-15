"use client";

import { SectionHeading } from "@/components/ui/SectionHeading";
import { Reveal } from "@/components/ui/Reveal";
import { useCycle } from "./useCycle";

const AREAS = [
  { n: "01", short: "Operations", title: "Run daily operations", text: "POS, online ordering, kitchen display and self-service kiosk, all taking orders into the same queue." },
  { n: "02", short: "Payments", title: "Manage payments", text: "Online payments through Stripe and card terminals supplied by ShopCube, every transaction tied to its order." },
  { n: "03", short: "Customers", title: "Build customer relationships", text: "Customer directory, loyalty, marketing and gift cards working from one record of who your customers are." },
  { n: "04", short: "Team", title: "Manage your team", text: "Staff, roles, permissions and workforce tools so every role sees what it needs and nothing more." },
  { n: "05", short: "Control", title: "Stay in control", text: "Business reports and operational visibility, from today's takings to the trends behind them." },
];

const CX = 300;
const CY = 300;
const R = 212;
const NODES = AREAS.map((a, i) => {
  const ang = -Math.PI / 2 + (i * 2 * Math.PI) / AREAS.length;
  return { ...a, x: CX + Math.cos(ang) * R, y: CY + Math.sin(ang) * R };
});

function Diagram({ active, onPick }: { active: number; onPick: (i: number) => void }) {
  const a = NODES[active];
  return (
    <svg viewBox="0 0 600 600" className="h-auto w-full max-w-[560px]" role="img" aria-label="ShopCube connects operations, payments, customers, team and control">
      <defs>
        <radialGradient id="eco-glow-b" cx="50%" cy="50%" r="50%">
          <stop offset="0%" stopColor="#ff4000" stopOpacity="0.22" />
          <stop offset="100%" stopColor="#ff4000" stopOpacity="0" />
        </radialGradient>
      </defs>
      <circle cx={CX} cy={CY} r={R + 60} fill="url(#eco-glow-b)" />
      {/* slowly rotating rings */}
      <g className="orbit" style={{ transformOrigin: "300px 300px", "--orbit-dur": "70s" } as React.CSSProperties}>
        <circle cx={CX} cy={CY} r={R} fill="none" stroke="#ffffff" strokeOpacity="0.18" strokeDasharray="3 9" />
      </g>
      <g className="orbit-rev" style={{ transformOrigin: "300px 300px", "--orbit-dur": "110s" } as React.CSSProperties}>
        <circle cx={CX} cy={CY} r={R + 40} fill="none" stroke="#ffffff" strokeOpacity="0.08" strokeDasharray="1 14" />
      </g>
      {NODES.map((n, i) => (
        <line
          key={n.n}
          x1={CX}
          y1={CY}
          x2={n.x}
          y2={n.y}
          stroke={i === active ? "#ff4000" : "#ffffff"}
          strokeOpacity={i === active ? 1 : 0.14}
          strokeWidth={i === active ? 2.5 : 1.5}
          style={{ transition: "stroke .5s ease, stroke-opacity .5s ease, stroke-width .5s ease" }}
        />
      ))}
      {/* glider that moves to the active node */}
      <g style={{ transform: `translate(${a.x}px, ${a.y}px)`, transition: "transform .9s cubic-bezier(.2,.8,.2,1)" }}>
        <circle r="60" fill="none" stroke="#ff4000" strokeOpacity="0.6" strokeWidth="1.5" />
        <circle r="60" fill="none" stroke="#ff4000" className="soft-pulse" style={{ transformOrigin: "0 0" }} />
      </g>
      {NODES.map((n, i) => {
        const on = i === active;
        return (
          <g key={n.n} onClick={() => onPick(i)} style={{ cursor: "pointer" }}>
            <circle cx={n.x} cy={n.y} r="46" fill={on ? "#ff4000" : "#262626"} stroke="#ffffff" strokeOpacity={on ? 0 : 0.12} style={{ transition: "fill .5s ease" }} />
            <text x={n.x} y={n.y - 6} textAnchor="middle" fontSize="11" fill={on ? "#ffffff" : "#ff4000"} fontFamily="var(--font-geist)" fontWeight="600" letterSpacing="1.5" style={{ transition: "fill .5s ease" }}>
              {n.n}
            </text>
            <text x={n.x} y={n.y + 13} textAnchor="middle" fontSize="13.5" fill="#ffffff" fontFamily="var(--font-geist)" fontWeight="500">
              {n.short}
            </text>
          </g>
        );
      })}
      <circle cx={CX} cy={CY} r="64" fill="#ffffff" />
      <rect x={CX - 12} y={CY - 26} width="24" height="24" rx="6" fill="#ff4000" />
      <rect x={CX - 4} y={CY - 18} width="8" height="8" rx="1.5" fill="#ffffff" />
      <text x={CX} y={CY + 22} textAnchor="middle" fontSize="14" fill="#1c1c1c" fontFamily="var(--font-bricolage)" fontWeight="600">
        ShopCube
      </text>
    </svg>
  );
}

/** Variant 02: the diagram rotates and cycles through the five areas; the copy follows the active node. */
export function EcosystemB() {
  const [active, setActive] = useCycle(AREAS.length, 3000);
  const a = AREAS[active];
  return (
    <section id="platform" className="bg-ink py-28 text-white lg:py-36">
      <div className="container-x">
        <SectionHeading
          eyebrow="The platform"
          title="Everything your business needs, working together."
          lede="Five outcome-based areas, connected by one system of record for orders, payments, customers, people and performance."
          tone="dark"
        />
        <div className="mt-16 grid items-center gap-14 lg:grid-cols-2 lg:gap-10">
          <Reveal className="order-2 lg:order-1">
            <div className="flex flex-wrap gap-2">
              {AREAS.map((ar, i) => (
                <button
                  key={ar.n}
                  type="button"
                  onClick={() => setActive(i)}
                  className={`rounded-full px-4 py-2 text-[13px] font-medium transition-colors ${i === active ? "bg-orange text-white" : "bg-white/8 text-white/70 hover:bg-white/14"}`}
                >
                  {ar.short}
                </button>
              ))}
            </div>
            <div key={a.n} className="stage-swap mt-10">
              <p className="font-display text-[13px] font-semibold text-orange">{a.n}</p>
              <h3 className="font-display heading-tight mt-3 text-[32px] font-semibold lg:text-[40px]">{a.title}</h3>
              <p className="mt-4 max-w-[460px] text-[16px] leading-relaxed text-white/65">{a.text}</p>
            </div>
            <div className="mt-8 h-[2px] w-full max-w-[460px] overflow-hidden rounded-full bg-white/10">
              <div key={active} className="cycle-bar h-full bg-orange" style={{ "--cycle-dur": "3s" } as React.CSSProperties} />
            </div>
          </Reveal>
          <Reveal className="order-1 flex justify-center lg:order-2" delay={120}>
            <Diagram active={active} onPick={setActive} />
          </Reveal>
        </div>
      </div>
    </section>
  );
}
