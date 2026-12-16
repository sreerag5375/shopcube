"use client";

import { SectionHeading } from "@/components/ui/SectionHeading";
import { Reveal } from "@/components/ui/Reveal";
import { useCycle } from "@/components/shared/useCycle";
import { STEPS } from "./A";

const N = STEPS.length;
const EASE = "cubic-bezier(.2,.8,.2,1)";

/* ---------- what each step looks like on the screen that handles it ---------- */

function Frame({ title, meta, children }: { title: string; meta: string; children: React.ReactNode }) {
  return (
    <div className="rounded-[20px] bg-[#141414] p-4 sm:p-5">
      <div className="flex items-center justify-between text-[11px] text-white/45">
        <span>{title}</span>
        <span className="tabular-nums">{meta}</span>
      </div>
      <div className="mt-3">{children}</div>
    </div>
  );
}

const ITEMS = [
  ["2 × Burger", "£24.00"],
  ["1 × Fries", "£4.50"],
  ["2 × Lemonade", "£9.90"],
];

function PlacedScreen() {
  return (
    <Frame title="Table 6 · your order" meta="12:04">
      <ul className="space-y-2 text-[12.5px] text-white/85">
        {ITEMS.map(([n, p]) => (
          <li key={n} className="flex justify-between"><span>{n}</span><span className="tabular-nums">{p}</span></li>
        ))}
      </ul>
      <div className="mt-4 grid h-10 place-items-center rounded-full bg-orange text-[12.5px] font-medium text-white">Place order · £38.40</div>
    </Frame>
  );
}

function TillScreen() {
  const rows = [
    { id: "#1183", where: "Takeaway", s: "Preparing" },
    { id: "#1184", where: "Table 6", s: "New", me: true },
    { id: "#1185", where: "Delivery", s: "Queued" },
  ];
  return (
    <Frame title="Orders · 3 open" meta="All channels">
      <ul className="space-y-1.5">
        {rows.map((r) => (
          <li key={r.id} className="flex items-center justify-between rounded-[11px] px-3 py-2.5 text-[12.5px]" style={{ background: r.me ? "rgba(255,64,0,.16)" : "rgba(255,255,255,.04)" }}>
            <span className="flex items-center gap-2">
              <span className="h-1.5 w-1.5 rounded-full" style={{ background: r.me ? "var(--orange)" : "rgba(255,255,255,.25)" }} />
              <span className="text-white/85">{r.id}</span>
              <span className="text-white/40">{r.where}</span>
            </span>
            <span style={{ color: r.me ? "var(--orange)" : "rgba(255,255,255,.4)" }}>{r.s}</span>
          </li>
        ))}
      </ul>
    </Frame>
  );
}

function PassScreen() {
  return (
    <Frame title="Hot section" meta="0:08">
      <div className="rounded-[14px] bg-white/[0.04] p-3.5" style={{ borderTop: "3px solid var(--orange)" }}>
        <div className="flex items-baseline justify-between">
          <span className="font-display text-[14px] font-semibold text-white">#1184</span>
          <span className="text-[11px] text-white/40">Table 6</span>
        </div>
        <ul className="mt-2.5 space-y-1.5 text-[12.5px] text-white/80"><li>2 × Burger</li><li>1 × Fries</li></ul>
      </div>
      <div className="mt-2 rounded-[14px] bg-white/[0.04] p-3.5" style={{ borderTop: "3px solid rgba(255,255,255,.18)" }}>
        <div className="flex items-baseline justify-between">
          <span className="font-display text-[14px] font-semibold text-white/60">Bar</span>
          <span className="text-[11px] text-white/40">Table 6</span>
        </div>
        <ul className="mt-2.5 text-[12.5px] text-white/50"><li>2 × Lemonade</li></ul>
      </div>
    </Frame>
  );
}

function PrepScreen() {
  const rows = [
    { n: "2 × Burger", s: "Cooking", pct: 70 },
    { n: "1 × Fries", s: "Ready", pct: 100 },
    { n: "2 × Lemonade", s: "Served", pct: 100 },
  ];
  return (
    <Frame title="#1184 · Table 6" meta="4:12">
      <ul className="space-y-3">
        {rows.map((r) => (
          <li key={r.n}>
            <div className="flex items-center justify-between text-[12.5px]">
              <span className="text-white/85">{r.n}</span>
              <span style={{ color: r.pct === 100 ? "rgba(255,255,255,.45)" : "var(--orange)" }}>{r.s}</span>
            </div>
            <span className="mt-1.5 block h-[4px] overflow-hidden rounded-full bg-white/10">
              <span className="block h-full rounded-full bg-orange" style={{ width: `${r.pct}%` }} />
            </span>
          </li>
        ))}
      </ul>
    </Frame>
  );
}

function PayScreen() {
  return (
    <Frame title="Table 6 · bill" meta="#1184">
      <p className="font-display text-[30px] font-semibold leading-none text-white tabular-nums">£38.40</p>
      <div className="mt-4 flex items-center gap-3 rounded-[14px] bg-white/[0.05] p-3">
        <span className="grid h-9 w-9 place-items-center rounded-full bg-orange text-white">
          <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" aria-hidden><path d="M20 6 9 17l-5-5" /></svg>
        </span>
        <div>
          <p className="text-[13px] font-medium text-white">Card · approved</p>
          <p className="text-[11.5px] text-white/45">Recorded against order #1184</p>
        </div>
      </div>
    </Frame>
  );
}

function ReportScreen() {
  const bars = [44, 58, 50, 72, 64, 92];
  return (
    <Frame title="Today · all sites" meta="Live">
      <div className="flex items-end justify-between">
        <div>
          <p className="font-display text-[28px] font-semibold leading-none text-white tabular-nums">£4,858.40</p>
          <p className="mt-1.5 text-[11.5px] text-white/45">215 orders</p>
        </div>
        <span className="rounded-full bg-orange/15 px-2.5 py-1 text-[11px] font-medium text-orange">+ #1184</span>
      </div>
      <div className="mt-4 flex h-[46px] items-end gap-1.5">
        {bars.map((b, i) => (
          <span key={i} className="flex-1 rounded-t-[3px]" style={{ height: `${b}%`, background: i === bars.length - 1 ? "var(--orange)" : "rgba(255,255,255,.2)" }} />
        ))}
      </div>
    </Frame>
  );
}

const SCREENS = [PlacedScreen, TillScreen, PassScreen, PrepScreen, PayScreen, ReportScreen];

/** The six steps as a vertical journey, with the screen for each step beside it. */
export function OrderFlowB() {
  const [active, setActive] = useCycle(N, 2800);
  const step = STEPS[active];
  const Screen = SCREENS[active];

  return (
    <section id="how-it-works" className="bg-surface py-20 md:py-28 lg:py-36">
      <div className="container-x">
        <SectionHeading
          eyebrow="How it works"
          title={
            <>
              From the first order to the final report.{" "}
              <span className="text-ink/45">Everything stays connected.</span>
            </>
          }
        />

        <div className="mt-14 grid gap-10 lg:mt-16 lg:grid-cols-[1fr_440px] lg:gap-16">
          {/* the journey */}
          <Reveal>
            <ol className="reveal-group relative">
              <span className="absolute bottom-7 left-[27px] top-7 w-px bg-ink/10" aria-hidden>
                <span className="block w-full bg-orange" style={{ height: `${(active / (N - 1)) * 100}%`, transition: `height .6s ${EASE}` }} />
              </span>
              {STEPS.map((s, i) => {
                const on = i === active;
                const done = i < active;
                return (
                  <li key={s.title}>
                    <button
                      type="button"
                      onClick={() => setActive(i)}
                      onMouseEnter={() => setActive(i)}
                      className="relative grid w-full grid-cols-[54px_1fr] items-start gap-5 py-3 text-left"
                      aria-current={on}
                    >
                      <span
                        className="relative z-10 grid h-[54px] w-[54px] place-items-center rounded-[17px] transition-all duration-500"
                        style={{
                          background: on ? "var(--orange)" : done ? "var(--ink)" : "#fff",
                          color: on || done ? "#fff" : "rgba(28,28,28,.5)",
                          border: on || done ? "1px solid transparent" : "1px solid rgba(28,28,28,.1)",
                          boxShadow: on ? "0 14px 30px -14px rgba(255,64,0,.75)" : "none",
                          transform: on ? "scale(1.12)" : "none",
                        }}
                      >
                        {s.icon}
                      </span>
                      <span className="min-w-0 pt-1">
                        <span className="flex items-center gap-2.5">
                          <span className="label-caps transition-colors duration-500" style={{ color: on ? "var(--orange)" : "rgba(28,28,28,.4)" }}>{s.lane}</span>
                          <span className="text-[11px] text-ink/30 tabular-nums">0{i + 1}</span>
                        </span>
                        <span className="font-display mt-1 block text-[18px] font-semibold leading-snug transition-colors duration-500" style={{ color: on ? "var(--ink)" : "rgba(28,28,28,.5)" }}>
                          {s.title}
                        </span>
                        <span className="grid transition-[grid-template-rows] duration-500" style={{ gridTemplateRows: on ? "1fr" : "0fr", transitionTimingFunction: EASE }}>
                          <span className="block overflow-hidden">
                            <span className="mt-1.5 block max-w-[440px] text-[14px] leading-relaxed text-muted">{s.text}</span>
                          </span>
                        </span>
                      </span>
                    </button>
                  </li>
                );
              })}
            </ol>
          </Reveal>

          {/* the screen for the active step */}
          <Reveal delay={120}>
            <div className="lg:sticky lg:top-28">
              <div className="rounded-[28px] bg-ink p-5 text-white shadow-[0_40px_80px_-40px_rgba(0,0,0,.6)] sm:p-6">
                <div className="flex items-center justify-between">
                  <span key={step.lane} className="stage-swap inline-flex items-center gap-2 rounded-full bg-white/10 px-3 py-1.5 text-[12px] font-medium">
                    <span className="h-1.5 w-1.5 rounded-full bg-orange" />
                    What {step.lane.toLowerCase()} sees
                  </span>
                  <span className="text-[12px] text-white/45 tabular-nums">Order #1184</span>
                </div>
                <div key={active} className="stage-swap mt-5">
                  <Screen />
                </div>
                <div className="mt-5 flex gap-1.5">
                  {STEPS.map((s, i) => (
                    <button key={s.title} type="button" aria-label={`Step ${i + 1}`} onClick={() => setActive(i)} className="h-1 flex-1 rounded-full transition-colors duration-500" style={{ background: i <= active ? "var(--orange)" : "rgba(255,255,255,.15)" }} />
                  ))}
                </div>
              </div>
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
