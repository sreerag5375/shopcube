"use client";

import { useEffect, useRef } from "react";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { Reveal } from "@/components/ui/Reveal";

/* Illustrative sample figures for the dashboard mock, not real ShopCube data. */
const KPIS = [
  { label: "Revenue this week", value: 12480, prefix: "£", delta: "+8.2%" },
  { label: "Orders", value: 1206, prefix: "", delta: "+5.1%" },
  { label: "Average order", value: 10.35, prefix: "£", delta: "+2.9%", decimals: 2 },
  { label: "Returning customers", value: 41, prefix: "", suffix: "%", delta: "+3 pts" },
];
const DAYS = ["Mon", "Tue", "Wed", "Thu", "Fri", "Sat", "Sun"];
const REVENUE = [1240, 1480, 1310, 1920, 2060, 2610, 1860];
const CHANNELS = [
  { name: "Counter", share: 46 },
  { name: "Online", share: 28 },
  { name: "Kiosk", share: 16 },
  { name: "Delivery", share: 10 },
];
const ORDERS = [
  { id: "#2481", items: "Flat white, croissant", total: "£7.40", via: "Counter" },
  { id: "#2480", items: "2 × Lunch bowl", total: "£21.00", via: "Online" },
  { id: "#2479", items: "Iced latte", total: "£4.20", via: "Kiosk" },
];
const HOURS = [12, 18, 34, 52, 48, 70, 88, 76, 58, 42, 30, 22];

const POINTS = [
  { title: "Sales reports", text: "Daily, weekly and by channel." },
  { title: "Orders & averages", text: "Volume, basket size and trends." },
  { title: "Growth over time", text: "This week against last, month on month." },
  { title: "Staff & permissions", text: "Roles, schedules and who can do what." },
  { title: "Operational visibility", text: "What is happening, as it happens." },
  { title: "Anywhere", text: "From the office, at home or on the move." },
];

function useCountUp(target: number, decimals = 0) {
  const ref = useRef<HTMLSpanElement>(null);
  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const fmt = (v: number) => v.toLocaleString("en-GB", { minimumFractionDigits: decimals, maximumFractionDigits: decimals });
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      el.textContent = fmt(target);
      return;
    }
    let raf = 0;
    const io = new IntersectionObserver(
      ([entry]) => {
        if (!entry.isIntersecting) return;
        io.disconnect();
        const start = performance.now();
        const dur = 1400;
        const tick = (now: number) => {
          const p = Math.min(1, (now - start) / dur);
          const e = 1 - Math.pow(1 - p, 3);
          el.textContent = fmt(target * e);
          if (p < 1) raf = requestAnimationFrame(tick);
        };
        raf = requestAnimationFrame(tick);
      },
      { threshold: 0.4 },
    );
    io.observe(el);
    return () => {
      io.disconnect();
      cancelAnimationFrame(raf);
    };
  }, [target, decimals]);
  return ref;
}

function Kpi({ k }: { k: (typeof KPIS)[number] }) {
  const ref = useCountUp(k.value, k.decimals ?? 0);
  return (
    <div className="rounded-2xl bg-surface p-4">
      <p className="text-[12px] text-muted">{k.label}</p>
      <p className="font-display mt-1 text-[24px] font-semibold tracking-[-0.02em] text-ink">
        {k.prefix}
        <span ref={ref}>0</span>
        {k.suffix}
      </p>
      <p className="mt-1 text-[12px] font-medium text-[#1f8f5a]">{k.delta} vs last week</p>
    </div>
  );
}

function Dashboard() {
  const max = Math.max(...REVENUE);
  const pts = HOURS.map((h, i) => `${(i / (HOURS.length - 1)) * 300},${60 - (h / 100) * 56}`).join(" ");
  return (
    <div className="rounded-[var(--radius-surface)] bg-white p-5 shadow-[0_40px_90px_-40px_rgba(0,0,0,.6)] lg:p-7">
      <div className="flex items-center justify-between">
        <div>
          <p className="label-caps text-muted">Overview · This week</p>
          <p className="font-display mt-1 text-[22px] font-semibold text-ink">Revenue &amp; orders</p>
        </div>
        <span className="rounded-full bg-surface px-3 py-1 text-[12px] font-medium text-ink/70">Illustrative · sample data</span>
      </div>

      <div className="mt-5 grid grid-cols-2 gap-3 lg:grid-cols-4">
        {KPIS.map((k) => (
          <Kpi key={k.label} k={k} />
        ))}
      </div>

      <div className="mt-6 grid gap-5 lg:grid-cols-[1.4fr_1fr]">
        <div className="rounded-2xl border border-ink/8 p-4">
          <div className="flex items-center justify-between">
            <p className="text-[13px] font-medium text-ink">Revenue by day</p>
            <p className="text-[12px] text-muted">£ per day</p>
          </div>
          <div className="mt-4 flex items-end gap-2.5">
            {REVENUE.map((v, i) => (
              <div key={DAYS[i]} className="flex flex-1 flex-col items-center gap-2">
                <span className="text-[10.5px] text-muted">{(v / 1000).toFixed(1)}k</span>
                <div className="flex h-[112px] w-full items-end">
                  <div
                    className={`grow-y w-full rounded-t-[6px] ${i === 5 ? "bg-orange" : "bg-ink/85"}`}
                    style={{ height: Math.round((v / max) * 112), transitionDelay: `${i * 70}ms` }}
                  />
                </div>
                <span className="text-[11px] text-muted">{DAYS[i]}</span>
              </div>
            ))}
          </div>
        </div>
        <div className="rounded-2xl border border-ink/8 p-4">
          <p className="text-[13px] font-medium text-ink">Orders by channel</p>
          <ul className="mt-4 space-y-3">
            {CHANNELS.map((c, i) => (
              <li key={c.name}>
                <div className="flex justify-between text-[12.5px]">
                  <span className="text-ink">{c.name}</span>
                  <span className="text-muted">{c.share}%</span>
                </div>
                <div className="mt-1.5 h-2 overflow-hidden rounded-full bg-surface">
                  <div className={`grow-x h-full rounded-full ${i === 0 ? "bg-orange" : "bg-ink/80"}`} style={{ width: `${c.share}%`, transitionDelay: `${200 + i * 90}ms` }} />
                </div>
              </li>
            ))}
          </ul>
        </div>
      </div>

      <div className="mt-5 grid gap-5 lg:grid-cols-[1fr_1.4fr]">
        <div className="rounded-2xl border border-ink/8 p-4">
          <div className="flex items-center justify-between">
            <p className="text-[13px] font-medium text-ink">Orders today</p>
            <p className="text-[12px] text-muted">by hour</p>
          </div>
          <svg viewBox="0 0 300 64" className="mt-3 h-16 w-full" aria-hidden>
            <polyline points={pts} fill="none" stroke="#ff4000" strokeWidth="2" strokeLinejoin="round" className="draw-path" />
            <polyline points={`0,64 ${pts} 300,64`} fill="#ff4000" fillOpacity="0.08" stroke="none" />
          </svg>
        </div>
        <div className="rounded-2xl border border-ink/8 p-4">
          <p className="text-[13px] font-medium text-ink">Latest orders</p>
          <ul className="mt-2 divide-y divide-ink/8">
            {ORDERS.map((o) => (
              <li key={o.id} className="flex items-center justify-between py-2.5 text-[12.5px]">
                <span className="flex items-center gap-3">
                  <span className="font-medium text-ink">{o.id}</span>
                  <span className="text-muted">{o.items}</span>
                </span>
                <span className="flex items-center gap-3">
                  <span className="rounded-full bg-surface px-2 py-0.5 text-[11px] text-ink/70">{o.via}</span>
                  <span className="font-medium text-ink">{o.total}</span>
                </span>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </div>
  );
}

/** Variant 02: a money-and-orders dashboard with animated figures and bars. */
export function ManagementB() {
  return (
    <section id="management" className="bg-ink py-28 text-white lg:py-36">
      <div className="container-x">
        <SectionHeading eyebrow="Business management" title="Understand your business. Stay in control." tone="dark" />
        <div className="mt-16 grid gap-12 lg:grid-cols-[1.25fr_0.75fr] lg:gap-16">
          <Reveal>
            <Dashboard />
          </Reveal>
          <Reveal delay={140}>
            <ul className="grid gap-x-8 gap-y-7 sm:grid-cols-2 lg:grid-cols-1">
              {POINTS.map((p) => (
                <li key={p.title} className="flex gap-4">
                  <span className="mt-[11px] block h-[2px] w-6 shrink-0 bg-orange" />
                  <div>
                    <h3 className="font-display text-[19px] font-semibold tracking-[-0.01em] text-white">{p.title}</h3>
                    <p className="mt-1 text-[14.5px] leading-relaxed text-white/60">{p.text}</p>
                  </div>
                </li>
              ))}
            </ul>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
