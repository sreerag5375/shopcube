"use client";

import Image from "next/image";
import { useEffect, useRef } from "react";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { useCycle } from "@/components/shared/useCycle";

/* Illustrative sample figures for the dashboard mock, not real ShopCube data. */
const KPIS = [
  {
    label: "Revenue this week",
    value: 12480,
    prefix: "£",
    delta: "+8.2%",
    spark: [30, 36, 33, 44, 41, 55, 52, 66, 62, 78],
  },
  {
    label: "Orders",
    value: 1206,
    prefix: "",
    delta: "+5.1%",
    spark: [34, 40, 37, 46, 52, 49, 60, 57, 68, 72],
  },
  {
    label: "Average order",
    value: 10.35,
    prefix: "£",
    delta: "+2.9%",
    decimals: 2,
    spark: [40, 44, 41, 47, 45, 52, 50, 56, 55, 60],
  },
  {
    label: "Returning customers",
    value: 41,
    prefix: "",
    suffix: "%",
    delta: "+3 pts",
    spark: [28, 33, 31, 38, 42, 40, 49, 53, 51, 62],
  },
];
const DAYS = ["Mon", "Tue", "Wed", "Thu", "Fri", "Sat", "Sun"];
const REVENUE = [1240, 1480, 1310, 1920, 2060, 2610, 1860];
const CHANNELS = [
  { name: "POS till", share: 42 },
  { name: "Website", share: 27 },
  { name: "QR table", share: 19 },
  { name: "Kiosk", share: 12 },
];
const ORDERS = [
  {
    id: "#2481",
    items: "Flat white, croissant",
    total: "£7.40",
    via: "POS till",
  },
  { id: "#2480", items: "2 × Lunch bowl", total: "£21.00", via: "Website" },
  { id: "#2479", items: "Iced latte", total: "£4.20", via: "QR table" },
  {
    id: "#2478",
    items: "Margherita, side salad",
    total: "£14.50",
    via: "Kiosk",
  },
  { id: "#2477", items: "2 × Americano", total: "£6.40", via: "POS till" },
];
const HOURS = [12, 18, 34, 52, 48, 70, 88, 76, 58, 42, 30, 22];
const SITES = ["All sites", "High Street", "Riverside", "Market Row"];

const POINTS = [
  {
    title: "Sales reports",
    text: "Know what is selling, by day, by week and by channel.",
  },
  {
    title: "Revenue and order trends",
    text: "Where takings are heading, not just where they landed.",
  },
  {
    title: "Performance by channel",
    text: "Till, website, QR table and kiosk, side by side.",
  },
  {
    title: "Staff and permissions",
    text: "Who can open the till, change a menu or pull a report.",
  },
  {
    title: "Multi-location",
    text: "Every site in one view, or one site at a time.",
  },
];

const SCREENS = [
  {
    tab: "Overview",
    kicker: "Overview · This week",
    title: "Revenue & orders",
  },
  { tab: "Sales", kicker: "Sales · This week", title: "Revenue by day" },
  {
    tab: "Channels",
    kicker: "Channels · Today",
    title: "Where orders come from",
  },
  { tab: "Orders", kicker: "Orders · Live", title: "Latest orders" },
];
const SCREEN_MS = 4200;
const EASE = "cubic-bezier(.16,1,.3,1)";

function useCountUp(target: number, decimals = 0) {
  const ref = useRef<HTMLSpanElement>(null);
  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const fmt = (v: number) =>
      v.toLocaleString("en-GB", {
        minimumFractionDigits: decimals,
        maximumFractionDigits: decimals,
      });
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

/** A soft curve through evenly spaced values (0-100), in a 200 × 100 box. */
function smooth(values: number[]) {
  const pts = values.map(
    (v, i) => [(i / (values.length - 1)) * 196, 100 - v] as const,
  );
  let d = `M${pts[0][0]},${pts[0][1]}`;
  for (let i = 0; i < pts.length - 1; i++) {
    const p0 = pts[Math.max(0, i - 1)];
    const p1 = pts[i];
    const p2 = pts[i + 1];
    const p3 = pts[Math.min(pts.length - 1, i + 2)];
    const c1 = [p1[0] + (p2[0] - p0[0]) / 6, p1[1] + (p2[1] - p0[1]) / 6];
    const c2 = [p2[0] - (p3[0] - p1[0]) / 6, p2[1] - (p3[1] - p1[1]) / 6];
    d += ` C${c1[0].toFixed(1)},${c1[1].toFixed(1)} ${c2[0].toFixed(1)},${c2[1].toFixed(1)} ${p2[0].toFixed(1)},${p2[1]}`;
  }
  return d;
}

function Kpi({ k }: { k: (typeof KPIS)[number] }) {
  const ref = useCountUp(k.value, k.decimals ?? 0);
  const id = `kpi-${k.label.replace(/\W+/g, "-").toLowerCase()}`;
  const line = smooth(k.spark);
  const last = k.spark[k.spark.length - 1];
  return (
    <div className="relative flex flex-col overflow-hidden rounded-[14px] bg-surface p-3.5 lg:p-5">
      {/* the week's trend, sitting behind the figure */}
      <div
        className="absolute inset-x-0 bottom-0 h-[34%] lg:h-[48%]"
        aria-hidden
      >
        <svg
          viewBox="0 0 200 100"
          preserveAspectRatio="none"
          className="h-full w-full"
        >
          <defs>
            <linearGradient id={id} x1="0" y1="0" x2="0" y2="1">
              <stop offset="0" stopColor="var(--orange)" stopOpacity="0.22" />
              <stop offset="1" stopColor="var(--orange)" stopOpacity="0" />
            </linearGradient>
          </defs>
          <path
            d={`${line} L200,${100 - last} L200,100 L0,100 Z`}
            fill={`url(#${id})`}
          />
          <path
            d={line}
            fill="none"
            stroke="var(--orange)"
            strokeWidth="1.75"
            strokeLinecap="round"
            vectorEffect="non-scaling-stroke"
          />
        </svg>
        {/* where the week has got to */}
        <span
          className="absolute left-[98%] h-[9px] w-[9px] -translate-x-1/2 -translate-y-1/2 rounded-full border-2 border-white bg-orange shadow-[0_0_0_4px_color-mix(in_srgb,var(--orange)_14%,transparent)]"
          style={{ top: `${100 - last}%` }}
        />
      </div>
      <div className="relative">
        <p className="text-[11.5px] text-muted lg:text-[13px]">{k.label}</p>
        <p className="font-display mt-0.5 text-[21px] font-semibold tracking-[-0.02em] text-ink lg:mt-1 lg:text-[28px]">
          {k.prefix}
          <span ref={ref}>0</span>
          {k.suffix}
        </p>
        <p className="mt-0.5 text-[11px] font-medium text-[#1f8f5a] lg:text-[12.5px]">
          {k.delta}
          <span className="hidden sm:inline"> vs last week</span>
        </p>
      </div>
    </div>
  );
}

/* ---- the four tablet screens; `on` replays each one's motion as it slides in ---- */

function OverviewScreen() {
  return (
    <>
      <div className="no-scrollbar flex gap-1.5 overflow-x-auto">
        {SITES.map((site, i) => (
          <span
            key={site}
            className={`whitespace-nowrap rounded-full px-2.5 py-1 text-[11px] font-medium ${i === 0 ? "bg-ink text-white" : "bg-surface text-ink/55"}`}
          >
            {site}
          </span>
        ))}
      </div>
      <div className="mt-3 grid min-h-0 flex-1 grid-cols-2 grid-rows-2 gap-2.5 lg:gap-3.5">
        {KPIS.map((k) => (
          <Kpi key={k.label} k={k} />
        ))}
      </div>
    </>
  );
}

function SalesScreen({ on }: { on: boolean }) {
  const max = Math.max(...REVENUE);
  return (
    <div className="flex min-h-0 flex-1 flex-col rounded-[14px] border border-ink/8 p-4 lg:p-5">
      <div className="flex items-center justify-between">
        <p className="text-[12.5px] font-medium text-ink">This week</p>
        <p className="text-[11.5px] text-muted">£ per day</p>
      </div>
      <div className="mt-3 flex min-h-0 flex-1 gap-2.5 lg:gap-3.5">
        {REVENUE.map((v, i) => (
          <div
            key={DAYS[i]}
            className="flex h-full flex-1 flex-col items-center gap-1.5"
          >
            <span className="text-[10.5px] text-muted">
              {(v / 1000).toFixed(1)}k
            </span>
            <div className="flex min-h-0 w-full flex-1 items-end">
              <div
                className={`w-full rounded-t-[6px] ${i === 5 ? "bg-orange" : "bg-ink/85"}`}
                style={{
                  height: on ? `${Math.round((v / max) * 100)}%` : "0%",
                  transition: `height .9s ${EASE} ${on ? 150 + i * 70 : 0}ms`,
                }}
              />
            </div>
            <span className="text-[11px] text-muted">{DAYS[i]}</span>
          </div>
        ))}
      </div>
    </div>
  );
}

function ChannelsScreen({ on }: { on: boolean }) {
  const pts = HOURS.map(
    (h, i) => `${(i / (HOURS.length - 1)) * 300},${50 - (h / 100) * 46}`,
  ).join(" ");
  return (
    <>
      <ul className="space-y-2.5 rounded-[14px] border border-ink/8 p-4 lg:space-y-4 lg:p-5">
        {CHANNELS.map((c, i) => (
          <li key={c.name}>
            <div className="flex justify-between text-[12px]">
              <span className="text-ink">{c.name}</span>
              <span className="text-muted">{c.share}%</span>
            </div>
            <div className="mt-1 h-[7px] overflow-hidden rounded-full bg-surface">
              <div
                className={`h-full origin-left rounded-full ${i === 0 ? "bg-orange" : "bg-ink/80"}`}
                style={{
                  width: `${c.share}%`,
                  transform: on ? "scaleX(1)" : "scaleX(0)",
                  transition: `transform .9s ${EASE} ${on ? 150 + i * 90 : 0}ms`,
                }}
              />
            </div>
          </li>
        ))}
      </ul>
      <div className="mt-2.5 flex min-h-0 flex-1 flex-col rounded-[14px] border border-ink/8 px-4 py-3 lg:mt-3.5 lg:p-5">
        <div className="flex items-center justify-between">
          <p className="text-[12px] font-medium text-ink">Orders today</p>
          <p className="text-[11px] text-muted">by hour</p>
        </div>
        <svg
          viewBox="0 0 300 54"
          className="mt-1.5 min-h-0 w-full flex-1 lg:mt-3"
          preserveAspectRatio="none"
          aria-hidden
        >
          <polyline
            points={`0,54 ${pts} 300,54`}
            fill="var(--orange)"
            fillOpacity="0.08"
            stroke="none"
          />
          <polyline
            points={pts}
            fill="none"
            stroke="var(--orange)"
            strokeWidth="2"
            strokeLinejoin="round"
            vectorEffect="non-scaling-stroke"
          />
        </svg>
      </div>
    </>
  );
}

function OrdersScreen({ on }: { on: boolean }) {
  return (
    <ul className="flex min-h-0 flex-1 flex-col divide-y divide-ink/8 rounded-[14px] border border-ink/8 px-4 lg:px-5">
      {ORDERS.map((o, i) => (
        <li
          key={o.id}
          className="flex flex-1 items-center justify-between gap-3 text-[12px] lg:text-[13.5px]"
          style={{
            opacity: on ? 1 : 0,
            transform: on ? "none" : "translateY(8px)",
            transition: `opacity .6s ${EASE} ${on ? 120 + i * 80 : 0}ms, transform .6s ${EASE} ${on ? 120 + i * 80 : 0}ms`,
          }}
        >
          <span className="flex min-w-0 items-center gap-3">
            <span className="font-medium text-ink">{o.id}</span>
            <span className="truncate text-muted">{o.items}</span>
          </span>
          <span className="flex shrink-0 items-center gap-2.5">
            <span className="rounded-full bg-surface px-2 py-0.5 text-[10.5px] text-ink/70">
              {o.via}
            </span>
            <span className="w-[46px] text-right font-medium text-ink">
              {o.total}
            </span>
          </span>
        </li>
      ))}
    </ul>
  );
}

/** A dashboard panel that walks through the back office, one view at a time. */
function Tablet() {
  const [active] = useCycle(SCREENS.length, SCREEN_MS);
  return (
    <div className="relative min-h-[430px] flex-1 overflow-hidden rounded-[26px] bg-white lg:min-h-[500px] lg:rounded-[30px]">
      {SCREENS.map((s, i) => {
        const on = i === active;
        return (
          <div
            key={s.tab}
            aria-hidden={!on}
            className="absolute inset-0 flex flex-col p-4 sm:p-5 lg:p-7"
            style={{
              opacity: on ? 1 : 0,
              transform: on ? "none" : `translateX(${i < active ? -32 : 32}px)`,
              transition: `opacity .7s ${EASE}, transform .7s ${EASE}`,
              pointerEvents: on ? "auto" : "none",
            }}
          >
            <div className="flex items-baseline justify-between gap-3">
              <p className="label-caps text-muted">{s.kicker}</p>
              <p className="text-[11px] text-ink/35">Sample data</p>
            </div>
            <p className="font-display mb-3.5 mt-1 text-[19px] font-semibold tracking-[-0.02em] text-ink lg:mb-5 lg:text-[24px]">
              {s.title}
            </p>
            {i === 0 && <OverviewScreen />}
            {i === 1 && <SalesScreen on={on} />}
            {i === 2 && <ChannelsScreen on={on} />}
            {i === 3 && <OrdersScreen on={on} />}
          </div>
        );
      })}
    </div>
  );
}

/** Back office as a bento: a live tablet, two chart cards and the venue itself. */
export function Management() {
  const max = Math.max(...REVENUE);
  return (
    <section id="management" className="bg-canvas py-28 lg:py-36">
      <div className="container-x">
        <SectionHeading
          title={
            <>
              Understand your business.{" "}
              <span className="text-ink/45">Stay in control.</span>
            </>
          }
          lede="Takings, orders and ordering channels in one place, for one venue or for every site you run."
        />

        <div className="reveal-group stagger-slow mt-14 grid gap-3 rounded-[36px] bg-black p-3 sm:p-4 lg:grid-cols-[1.55fr_0.78fr_0.78fr] lg:gap-4 lg:rounded-[44px] lg:p-5">
          {/* the dashboard */}
          <div className="flex flex-col">
            <Tablet />
          </div>

          {/* two chart cards */}
          <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-1 lg:grid-rows-2 lg:gap-4">
            <div className="flex min-h-[225px] flex-col justify-between rounded-[26px] border border-white/14 bg-panel p-5 lg:p-6 text-white lg:rounded-[30px]">
              <h3 className="font-display text-[22px] font-semibold leading-[1.15] tracking-[-0.02em]">
                Takings, day by day
              </h3>
              <div>
                <div className="flex h-[104px] items-end gap-[7px]">
                  {REVENUE.map((v, i) => (
                    <div
                      key={DAYS[i]}
                      className="grow-y flex-1 rounded-t-[5px]"
                      style={{
                        height: `${Math.round((v / max) * 100)}%`,
                        background:
                          "linear-gradient(180deg,var(--accent-soft) 0%,var(--orange) 38%,color-mix(in srgb,var(--orange) 22%,transparent) 100%)",
                        transitionDelay: `${500 + i * 80}ms`,
                      }}
                    />
                  ))}
                </div>
                <p className="mt-3 text-[11.5px] text-white/40">
                  Sample week, Monday to Sunday
                </p>
              </div>
            </div>
            <div className="flex min-h-[225px] flex-col justify-between rounded-[26px] bg-surface-warm p-5 text-ink lg:rounded-[30px]">
              <h3 className="font-display text-[22px] font-semibold leading-[1.15] tracking-[-0.02em]">
                Every channel, side by side
              </h3>
              <ul className="mt-4 space-y-2">
                {CHANNELS.map((c, i) => (
                  <li key={c.name}>
                    <div className="flex justify-between text-[12.5px]">
                      <span>{c.name}</span>
                      <span className="text-ink/45">{c.share}%</span>
                    </div>
                    <div className="mt-1.5 h-[6px] overflow-hidden rounded-full bg-ink/10">
                      <div
                        className={`grow-x h-full rounded-full ${i === 0 ? "bg-orange" : "bg-ink"}`}
                        style={{
                          width: `${c.share}%`,
                          transitionDelay: `${700 + i * 90}ms`,
                        }}
                      />
                    </div>
                  </li>
                ))}
                <li className="text-[11.5px] text-ink/40">
                  Sample share of orders
                </li>
              </ul>
            </div>
          </div>

          {/* the venue */}
          <div className="tile relative min-h-[300px] !rounded-[26px] lg:!rounded-[30px]">
            <Image
              src="/images/owner-phone-clean.jpg"
              alt="An owner checking the day's sales on a phone at a desk"
              fill
              sizes="(min-width: 1024px) 280px, 100vw"
              className="object-cover object-[30%_50%]"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-black/75 via-black/10 to-transparent" />
            <div className="absolute inset-x-0 bottom-0 p-6 text-white">
              <p className="font-display text-[20px] font-semibold tracking-[-0.02em]">
                Wherever you are
              </p>
              <p className="mt-1.5 text-[13.5px] leading-relaxed text-white/75">
                From the office, at home, or between venues.
              </p>
            </div>
          </div>
        </div>

        <ul className="reveal-group mt-14 grid gap-x-10 gap-y-8 sm:grid-cols-2 lg:grid-cols-3">
          {POINTS.map((p) => (
            <li key={p.title} className="flex gap-4">
              <span className="mt-[11px] block h-[2px] w-6 shrink-0 bg-orange" />
              <div>
                <h3 className="font-display text-[19px] font-semibold tracking-[-0.01em] text-ink">
                  {p.title}
                </h3>
                <p className="mt-1 text-[14.5px] leading-relaxed text-muted">
                  {p.text}
                </p>
              </div>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
