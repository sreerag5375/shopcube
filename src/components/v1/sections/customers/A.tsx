"use client";

import { SectionHeading } from "@/components/ui/SectionHeading";
import { Reveal } from "@/components/ui/Reveal";
import { useCycle } from "../useCycle";

type Stop = {
  label: string;
  line: string;
  /** what the customer record looks like at this point */
  state: string;
  sub: string;
  points: number;
  reward?: string;
  badge?: string;
  tool: string;
};

const STOPS: Stop[] = [
  {
    label: "Visits",
    line: "Someone walks in, or finds your ordering site for the first time.",
    state: "New customer",
    sub: "First visit · today",
    points: 0,
    tool: "Customer directory",
  },
  {
    label: "Orders",
    line: "They order. The order is saved against them, not against a stranger.",
    state: "Order #1184",
    sub: "Flat white · croissant",
    points: 0,
    tool: "POS & online ordering",
  },
  {
    label: "Joins loyalty",
    line: "They join your loyalty programme at the till or at checkout.",
    state: "Loyalty member",
    sub: "Joined today",
    points: 25,
    tool: "Loyalty",
  },
  {
    label: "Gets a reward",
    line: "Points turn into something worth coming back for — or a gift card does.",
    state: "Reward unlocked",
    sub: "Email sent this morning",
    points: 120,
    reward: "Free coffee",
    tool: "Marketing & gift cards",
  },
  {
    label: "Comes back",
    line: "And you can see it happen, because it is the same customer record.",
    state: "Regular",
    sub: "4th visit this month",
    points: 145,
    badge: "Returned",
    tool: "Customer directory",
  },
];

const N = STOPS.length;
const CX = 280;
const CY = 280;
const R = 196;
const C = 2 * Math.PI * R;

const POINTS = STOPS.map((s, i) => {
  const ang = -Math.PI / 2 + (i * 2 * Math.PI) / N;
  return { ...s, ang, x: CX + Math.cos(ang) * R, y: CY + Math.sin(ang) * R };
});

function Ring({ active, onPick }: { active: number; onPick: (i: number) => void }) {
  const p = POINTS[active];
  return (
    <svg viewBox="-56 -6 672 572" className="h-auto w-full max-w-[470px]" role="img" aria-label="The journey from a first visit to a returning regular">
      <g className="orbit" style={{ transformOrigin: "280px 280px", "--orbit-dur": "90s" } as React.CSSProperties}>
        <circle cx={CX} cy={CY} r={R + 42} fill="none" stroke="#1c1c1c" strokeOpacity="0.08" strokeDasharray="2 12" />
      </g>
      <circle cx={CX} cy={CY} r={R} fill="none" stroke="#1c1c1c" strokeOpacity="0.1" strokeWidth="1.5" />
      {/* progress arc */}
      <circle
        cx={CX}
        cy={CY}
        r={R}
        fill="none"
        stroke="#ff4000"
        strokeWidth="2.5"
        strokeLinecap="round"
        strokeDasharray={C}
        strokeDashoffset={C - (active / (N - 1)) * C * 0.999}
        transform={`rotate(-90 ${CX} ${CY})`}
        style={{ transition: "stroke-dashoffset .9s cubic-bezier(.2,.8,.2,1)" }}
      />
      {/* travelling customer token */}
      <g
        style={{
          transform: `translate(${p.x}px, ${p.y}px)`,
          transition: "transform .9s cubic-bezier(.2,.8,.2,1)",
        }}
      >
        <circle r="26" fill="none" stroke="#ff4000" strokeOpacity="0.5" className="soft-pulse" style={{ transformOrigin: "0 0" }} />
        <circle r="19" fill="#ff4000" />
        <circle cx="0" cy="-4.5" r="4.2" fill="#fff" />
        <path d="M-7 8a7 7 0 0 1 14 0Z" fill="#fff" />
      </g>
      {POINTS.map((n, i) => {
        const on = i === active;
        const done = i < active;
        const anchor = Math.cos(n.ang) > 0.3 ? "start" : Math.cos(n.ang) < -0.3 ? "end" : "middle";
        const lx = CX + Math.cos(n.ang) * (R + 34);
        const ly = CY + Math.sin(n.ang) * (R + 34) + 4;
        return (
          <g key={n.label} onClick={() => onPick(i)} style={{ cursor: "pointer" }}>
            <circle cx={n.x} cy={n.y} r="22" fill="transparent" />
            <circle
              cx={n.x}
              cy={n.y}
              r={on ? 0 : 7}
              fill={done ? "#ff4000" : "#ffffff"}
              stroke={done ? "#ff4000" : "#1c1c1c"}
              strokeOpacity={done ? 1 : 0.2}
              strokeWidth="1.5"
              style={{ transition: "r .4s ease, fill .5s ease" }}
            />
            <text
              x={lx}
              y={ly}
              textAnchor={anchor}
              fontSize="13.5"
              fontFamily="var(--font-geist)"
              fontWeight={on ? 600 : 500}
              fill={on ? "#ff4000" : "#1c1c1c"}
              fillOpacity={on ? 1 : 0.42}
              style={{ transition: "fill .5s ease, fill-opacity .5s ease" }}
            >
              {n.label}
            </text>
          </g>
        );
      })}
    </svg>
  );
}

function CustomerCard({ s }: { s: Stop }) {
  return (
    <div className="w-[212px] rounded-[22px] border border-ink/10 bg-white p-5 shadow-[0_24px_60px_-34px_rgba(0,0,0,.45)]">
      <div key={s.state} className="stage-swap">
        <div className="flex items-center gap-3">
          <span className="grid h-10 w-10 place-items-center rounded-full bg-surface-warm">
            <svg width="19" height="19" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" className="text-ink/55" aria-hidden>
              <circle cx="12" cy="8" r="3.6" />
              <path d="M5 20a7 7 0 0 1 14 0" />
            </svg>
          </span>
          <div className="min-w-0">
            <p className="font-display truncate text-[14.5px] font-semibold text-ink">{s.state}</p>
            <p className="truncate text-[12px] text-muted">{s.sub}</p>
          </div>
        </div>

        <div className="mt-4 flex items-end justify-between border-t border-ink/8 pt-4">
          <div>
            <p className="label-caps text-ink/40">Points</p>
            <p className="font-display mt-1 text-[24px] font-semibold leading-none text-ink">{s.points}</p>
          </div>
          {s.badge && (
            <span className="rounded-full bg-orange/10 px-2.5 py-1 text-[11px] font-medium text-orange">{s.badge}</span>
          )}
        </div>

        <div
          className="grid transition-[grid-template-rows] duration-500"
          style={{ gridTemplateRows: s.reward ? "1fr" : "0fr" }}
        >
          <div className="overflow-hidden">
            <div className="mt-4 flex items-center gap-2.5 rounded-[14px] bg-orange px-3 py-2.5 text-white">
              <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" aria-hidden>
                <rect x="2.5" y="7" width="19" height="13" rx="2.5" />
                <path d="M2.5 11.5h19M12 7V4.5" />
              </svg>
              <span className="text-[12.5px] font-medium">{s.reward ?? ""}</span>
            </div>
          </div>
        </div>
      </div>
      <p className="mt-4 text-[10.5px] leading-tight text-muted/70">Illustrative customer record</p>
    </div>
  );
}

/** Keeping the customer, shown as one record moving round the loop. */
export function Loyalty() {
  const [active, setActive] = useCycle(N, 3000);
  const s = STOPS[active];

  return (
    <section id="customers" className="bg-surface py-20 md:py-28 lg:py-36">
      <div className="container-x">
        <SectionHeading
          eyebrow="Customers"
          title={
            <>
              Turn great experiences{" "}
              <span className="text-ink/45">into lasting relationships.</span>
            </>
          }
          lede="Your customer directory, loyalty, marketing and gift cards all work from the same record — so a first visit can turn into a regular one."
        />

        <div className="mt-14 grid items-center gap-12 lg:mt-16 lg:grid-cols-2 lg:gap-16">
          <Reveal className="order-2 lg:order-1">
            <div className="reveal-group stagger-fast flex flex-wrap gap-2">
              {STOPS.map((st, i) => (
                <button
                  key={st.label}
                  type="button"
                  onClick={() => setActive(i)}
                  className={`rounded-full px-4 py-2 text-[13px] font-medium transition-colors ${
                    i === active ? "bg-ink text-white" : "bg-white text-ink/60 hover:text-ink"
                  }`}
                >
                  {st.label}
                </button>
              ))}
            </div>
            <div key={s.label} className="stage-swap mt-9">
              <p className="font-display text-[13px] font-semibold text-orange">{s.tool}</p>
              <p className="font-display heading-tight mt-3 max-w-[420px] text-[24px] font-semibold text-ink lg:text-[30px]">
                {s.line}
              </p>
            </div>
            <div className="mt-8 h-[2px] w-full max-w-[420px] overflow-hidden rounded-full bg-ink/10">
              <div key={active} className="cycle-bar h-full bg-orange" style={{ "--cycle-dur": "3s" } as React.CSSProperties} />
            </div>
          </Reveal>

          <Reveal className="order-1 lg:order-2" delay={120}>
            <div className="relative flex justify-center">
              <Ring active={active} onPick={setActive} />
              <div className="absolute inset-0 grid place-items-center">
                <CustomerCard s={s} />
              </div>
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
