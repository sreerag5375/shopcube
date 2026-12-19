"use client";

import { SectionHeading } from "@/components/ui/SectionHeading";
import { Reveal } from "@/components/ui/Reveal";
import { useCycle } from "@/components/shared/useCycle";

const AREAS = [
  { n: "01", short: "Operations", title: "Run daily operations", text: "POS, online ordering, self-service kiosk and kitchen management, all feeding the same queue of orders." },
  { n: "02", short: "Payments", title: "Manage payments", text: "Online payments through Stripe and card terminals supplied by ShopCube, every transaction tied to its order." },
  { n: "03", short: "Customers", title: "Build customer relationships", text: "Customer directory, loyalty, marketing and gift cards working from one record of who your customers are." },
  { n: "04", short: "Team", title: "Manage your team", text: "Staff accounts, roles, permissions and payroll-related tools, so every role sees what it needs and nothing more." },
  { n: "05", short: "Control", title: "Stay in control", text: "Business reporting, operational visibility and food safety compliance, from today's takings to the trends behind them." },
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
          <stop offset="0%" stopColor="var(--orange)" stopOpacity="0.22" />
          <stop offset="100%" stopColor="var(--orange)" stopOpacity="0" />
        </radialGradient>
        {/* flat orange unless the variant sets the two ends (variant 2 fades it into violet) */}
        <linearGradient id="eco-fill" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0" stopColor="var(--grad-start, var(--orange))" />
          <stop offset="0.45" stopColor="var(--orange)" />
          <stop offset="0.64" stopColor="var(--grad-m1, var(--orange))" />
          <stop offset="0.82" stopColor="var(--grad-m2, var(--orange))" />
          <stop offset="1" stopColor="var(--grad-end, var(--orange))" />
        </linearGradient>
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
          stroke={i === active ? "var(--orange)" : "#ffffff"}
          strokeOpacity={i === active ? 1 : 0.14}
          strokeWidth={i === active ? 2.5 : 1.5}
          style={{ transition: "stroke .5s ease, stroke-opacity .5s ease, stroke-width .5s ease" }}
        />
      ))}
      {/* glider that moves to the active node */}
      <g style={{ transform: `translate(${a.x}px, ${a.y}px)`, transition: "transform .9s cubic-bezier(.2,.8,.2,1)" }}>
        <circle r="60" fill="none" stroke="var(--orange)" strokeOpacity="0.6" strokeWidth="1.5" />
        <circle r="60" fill="none" stroke="var(--orange)" className="soft-pulse" style={{ transformOrigin: "0 0" }} />
      </g>
      {NODES.map((n, i) => {
        const on = i === active;
        return (
          <g key={n.n} onClick={() => onPick(i)} style={{ cursor: "pointer" }}>
            <circle cx={n.x} cy={n.y} r="46" fill={on ? "url(#eco-fill)" : "var(--raised)"} stroke="#ffffff" strokeOpacity={on ? 0 : 0.12} style={{ transition: "fill .5s ease" }} />
            <text x={n.x} y={n.y - 6} textAnchor="middle" fontSize="11" fill={on ? "var(--on-accent)" : "var(--orange)"} fontFamily="var(--font-geist)" fontWeight="600" letterSpacing="1.5" style={{ transition: "fill .5s ease" }}>
              {n.n}
            </text>
            <text x={n.x} y={n.y + 13} textAnchor="middle" fontSize="13.5" fill={on ? "var(--on-accent)" : "#ffffff"} fontFamily="var(--font-geist)" fontWeight="500">
              {n.short}
            </text>
          </g>
        );
      })}
      <circle cx={CX} cy={CY} r="64" fill="#ffffff" />
      <rect x={CX - 12} y={CY - 26} width="24" height="24" rx="6" fill="url(#eco-fill)" />
      <rect x={CX - 4} y={CY - 18} width="8" height="8" rx="1.5" fill="#ffffff" />
      <text x={CX} y={CY + 22} textAnchor="middle" fontSize="14" fill="#1c1c1c" fontFamily="var(--font-bricolage)" fontWeight="600">
        ShopCube
      </text>
    </svg>
  );
}

/** The diagram rotates and cycles through the five areas; the copy follows the active node. */
export function Ecosystem() {
  const [active, setActive] = useCycle(AREAS.length, 3000);
  return (
    <section id="platform" className="bg-ink py-28 text-white lg:py-36">
      <div className="container-x">
        <SectionHeading
          title="Everything your business needs, working together."
          tone="dark"
        />
        <div className="mt-10 grid items-center gap-14 lg:mt-12 lg:grid-cols-2 lg:gap-10">
          <Reveal className="order-2 lg:order-1">
            <ul className="reveal-group">
              {AREAS.map((ar, i) => {
                const on = i === active;
                return (
                  <li key={ar.n}>
                    <button
                      type="button"
                      onClick={() => setActive(i)}
                      aria-expanded={on}
                      className="flex w-full items-baseline gap-4 py-5 text-left"
                    >
                      <span
                        className="font-display shrink-0 text-[12px] font-semibold transition-colors duration-500"
                        style={{ color: on ? "var(--orange)" : "rgba(255,255,255,.3)" }}
                      >
                        {ar.n}
                      </span>
                      <span
                        className="font-display heading-tight text-[22px] font-semibold tracking-[-0.02em] transition-colors duration-500 lg:text-[27px]"
                        style={{ color: on ? "#fff" : "rgba(255,255,255,.45)" }}
                      >
                        {ar.title}
                      </span>
                    </button>
                    <div
                      className="grid transition-[grid-template-rows] duration-500 ease-[cubic-bezier(.2,.8,.2,1)]"
                      style={{ gridTemplateRows: on ? "1fr" : "0fr" }}
                    >
                      <div className="overflow-hidden">
                        <p className="max-w-[440px] pb-6 pl-8 text-[15px] leading-relaxed text-white/60">
                          {ar.text}
                        </p>
                      </div>
                    </div>
                    {/* the divider doubles as the timer for the open area */}
                    <div className="relative h-px w-full bg-white/12">
                      {on && (
                        <span
                          key={active}
                          className="cycle-bar absolute left-0 top-[-0.5px] h-[2px] w-full bg-orange"
                          style={{ "--cycle-dur": "3s" } as React.CSSProperties}
                        />
                      )}
                    </div>
                  </li>
                );
              })}
            </ul>
          </Reveal>
          <Reveal className="order-1 flex justify-center lg:order-2" delay={120}>
            <Diagram active={active} onPick={setActive} />
          </Reveal>
        </div>
      </div>
    </section>
  );
}
