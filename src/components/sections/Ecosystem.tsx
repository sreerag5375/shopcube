"use client";

import { SectionHeading } from "@/components/ui/SectionHeading";
import { Reveal } from "@/components/ui/Reveal";
import { useVariant } from "@/components/variant/variantStore";
import { EcosystemB } from "./b/EcosystemB";

const AREAS = [
  {
    n: "01",
    title: "Run daily operations",
    text: "POS, online ordering, kitchen display and self-service kiosk.",
    short: "Operations",
  },
  {
    n: "02",
    title: "Manage payments",
    text: "Online payments and physical card terminals.",
    short: "Payments",
  },
  {
    n: "03",
    title: "Build customer relationships",
    text: "Customer directory, loyalty, marketing and gift cards.",
    short: "Customers",
  },
  {
    n: "04",
    title: "Manage your team",
    text: "Staff, roles, permissions and workforce tools.",
    short: "Team",
  },
  {
    n: "05",
    title: "Stay in control",
    text: "Business reports, operational visibility and food safety tools.",
    short: "Control",
  },
];

/** Radial ecosystem diagram: five outcome areas connected to ShopCube at the centre. */
function Diagram({ dark = false }: { dark?: boolean }) {
  const nodeFill = dark ? "#262626" : "#ffffff";
  const nodeText = dark ? "#ffffff" : "#1c1c1c";
  const ringStroke = dark ? "#ffffff" : "#1c1c1c";
  const cx = 300;
  const cy = 300;
  const R = 215;
  const nodes = AREAS.map((a, i) => {
    const ang = -Math.PI / 2 + (i * 2 * Math.PI) / AREAS.length;
    return { ...a, x: cx + Math.cos(ang) * R, y: cy + Math.sin(ang) * R };
  });
  return (
    <svg viewBox="0 0 600 600" className="h-auto w-full max-w-[560px]" role="img" aria-label="ShopCube connects operations, payments, customers, team and control">
      <defs>
        <radialGradient id="eco-glow" cx="50%" cy="50%" r="50%">
          <stop offset="0%" stopColor="#ff4000" stopOpacity="0.16" />
          <stop offset="100%" stopColor="#ff4000" stopOpacity="0" />
        </radialGradient>
      </defs>
      <circle cx={cx} cy={cy} r={R + 60} fill="url(#eco-glow)" />
      <circle cx={cx} cy={cy} r={R} fill="none" stroke={ringStroke} strokeOpacity="0.12" strokeDasharray="2 6" />
      {nodes.map((n, i) => (
        <line
          key={n.n}
          x1={cx}
          y1={cy}
          x2={n.x}
          y2={n.y}
          stroke="#ff4000"
          strokeWidth="1.5"
          strokeDasharray="300"
          strokeDashoffset="300"
          style={{ animation: `eco-draw 1.2s ${0.15 * i}s cubic-bezier(.2,.8,.2,1) forwards` }}
        />
      ))}
      {nodes.map((n) => (
        <g key={n.n}>
          <circle cx={n.x} cy={n.y} r="46" fill={nodeFill} stroke={ringStroke} strokeOpacity="0.1" />
          <circle cx={n.x} cy={n.y} r="46" fill="none" stroke="#ff4000" strokeOpacity="0.35" />
          <text x={n.x} y={n.y - 6} textAnchor="middle" fontSize="11" fill="#ff4000" fontFamily="var(--font-geist)" fontWeight="600" letterSpacing="1.5">
            {n.n}
          </text>
          <text x={n.x} y={n.y + 13} textAnchor="middle" fontSize="13.5" fill={nodeText} fontFamily="var(--font-geist)" fontWeight="500">
            {n.short}
          </text>
        </g>
      ))}
      <circle cx={cx} cy={cy} r="64" fill={dark ? "#ff4000" : "#1c1c1c"} />
      <rect x={cx - 12} y={cy - 26} width="24" height="24" rx="6" fill={dark ? "#ffffff" : "#ff4000"} />
      <rect x={cx - 4} y={cy - 18} width="8" height="8" rx="1.5" fill={dark ? "#ff4000" : "#ffffff"} />
      <text x={cx} y={cy + 22} textAnchor="middle" fontSize="14" fill="#ffffff" fontFamily="var(--font-bricolage)" fontWeight="600">
        ShopCube
      </text>
      <style>{`@keyframes eco-draw { to { stroke-dashoffset: 0; } }`}</style>
    </svg>
  );
}

function EcosystemA() {
  return (
    <section id="platform" className="bg-surface-warm py-28 lg:py-36">
      <div className="container-x">
        <SectionHeading
          eyebrow="The platform"
          title="Everything your business needs, working together."
          lede="Five outcome-based areas, connected by one system of record for orders, payments, customers, people and performance."
        />
        <div className="mt-16 grid items-center gap-14 lg:grid-cols-[1fr_1fr] lg:gap-10">
          <Reveal className="order-2 lg:order-1">
            <ol className="divide-y divide-ink/10">
              {AREAS.map((a) => (
                <li key={a.n} className="group flex gap-6 py-6">
                  <span className="font-display pt-1 text-[13px] font-semibold text-orange">{a.n}</span>
                  <div>
                    <h3 className="font-display text-[22px] font-semibold tracking-[-0.015em] text-ink lg:text-[24px]">
                      {a.title}
                    </h3>
                    <p className="mt-1.5 text-[15px] leading-relaxed text-muted">{a.text}</p>
                  </div>
                </li>
              ))}
            </ol>
          </Reveal>
          <Reveal className="order-1 flex justify-center lg:order-2" delay={120}>
            <Diagram />
          </Reveal>
        </div>
      </div>
    </section>
  );
}

export function Ecosystem() {
  return useVariant() === "b" ? <EcosystemB /> : <EcosystemA />;
}
