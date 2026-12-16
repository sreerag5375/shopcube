"use client";

import { SectionHeading } from "@/components/ui/SectionHeading";
import { Reveal } from "@/components/ui/Reveal";
import { useCycle } from "@/components/shared/useCycle";
import { STEPS } from "./A";

const N = STEPS.length;
const EASE = "cubic-bezier(.2,.8,.2,1)";
const centre = (i: number) => ((i + 0.5) / N) * 100;

/** How the one order reads at each step. */
const STATE = [
  { time: "12:04", status: "Placed", via: "QR · Table 6", hold: "Customer" },
  { time: "12:04", status: "In the queue", via: "Same screen as takeaway", hold: "Till" },
  { time: "12:05", status: "At the pass", via: "Hot section · bar", hold: "Kitchen" },
  { time: "12:09", status: "Cooking", via: "Fries ready · burgers 2 min", hold: "Kitchen & floor" },
  { time: "12:31", status: "Paid £38.40", via: "Card · approved", hold: "Till" },
  { time: "12:31", status: "In today's report", via: "Nothing retyped", hold: "Owner" },
];

function OrderCard({ i, compact = false }: { i: number; compact?: boolean }) {
  const s = STATE[i];
  const last = i === N - 1;
  return (
    <div className={`rounded-[22px] bg-white text-ink shadow-[0_30px_60px_-30px_rgba(0,0,0,.6)] ${compact ? "p-5" : "w-[250px] p-5"}`}>
      <div className="flex items-center justify-between">
        <span className="font-display text-[17px] font-semibold">#1184</span>
        <span key={s.time} className="stage-swap text-[12px] text-muted tabular-nums">{s.time}</span>
      </div>
      <ul className="mt-3 space-y-1 text-[12.5px] text-ink/70">
        <li className="flex justify-between"><span>2 × Burger</span><span className="tabular-nums">£24.00</span></li>
        <li className="flex justify-between"><span>1 × Fries</span><span className="tabular-nums">£4.50</span></li>
        <li className="flex justify-between"><span>2 × Lemonade</span><span className="tabular-nums">£9.90</span></li>
      </ul>
      <div key={i} className="stage-swap mt-4 rounded-[14px] px-3.5 py-3" style={{ background: last ? "var(--ink)" : "rgba(255,64,0,.09)" }}>
        <p className="flex items-center gap-2 text-[13px] font-medium" style={{ color: last ? "#fff" : "var(--orange)" }}>
          <span className="h-1.5 w-1.5 rounded-full" style={{ background: last ? "var(--orange)" : "var(--orange)" }} />
          {s.status}
        </p>
        <p className="mt-0.5 text-[11.5px]" style={{ color: last ? "rgba(255,255,255,.6)" : "rgba(28,28,28,.55)" }}>{s.via}</p>
      </div>
    </div>
  );
}

/** The same six steps, but the order itself travels the rail and changes as it goes. */
export function OrderFlowC() {
  const [active, setActive] = useCycle(N, 2600);

  return (
    <section id="how-it-works" className="bg-ink py-20 text-white md:py-28 lg:py-36">
      <div className="container-x">
        <SectionHeading
          eyebrow="How it works"
          title={
            <>
              From the first order to the final report.{" "}
              <span className="text-white/45">Everything stays connected.</span>
            </>
          }
          tone="dark"
        />

        {/* desktop: lanes across the top, the order moving between them */}
        <Reveal className="mt-14 hidden lg:mt-16 lg:block">
          <div className="relative">
            {/* lane markers and rail */}
            <div className="reveal-group stagger-fast grid grid-cols-6">
              {STEPS.map((s, i) => {
                const on = i === active;
                const done = i < active;
                return (
                  <button key={s.title} type="button" onClick={() => setActive(i)} onMouseEnter={() => setActive(i)} className="flex flex-col items-center" aria-current={on}>
                    <span className="label-caps transition-colors duration-500" style={{ color: on ? "var(--orange)" : "rgba(255,255,255,.4)" }}>{s.lane}</span>
                    <span
                      className="mt-4 grid h-4 w-4 place-items-center rounded-full border-2 transition-all duration-500"
                      style={{
                        borderColor: on || done ? "var(--orange)" : "rgba(255,255,255,.2)",
                        background: on ? "var(--orange)" : done ? "var(--orange)" : "var(--ink)",
                        transform: on ? "scale(1.4)" : "none",
                        boxShadow: on ? "0 0 0 6px rgba(255,64,0,.2)" : "none",
                      }}
                    />
                  </button>
                );
              })}
            </div>
            <div className="absolute top-[49px] h-[2px] rounded-full bg-white/10" style={{ left: `${centre(0)}%`, width: `${centre(N - 1) - centre(0)}%` }}>
              <div className="h-full rounded-full bg-orange" style={{ width: `${(active / (N - 1)) * 100}%`, transition: `width .6s ${EASE}` }} />
            </div>

            {/* the travelling order */}
            <div className="relative mt-8 h-[228px]">
              <div className="absolute top-0" style={{ left: `${centre(active)}%`, transform: "translateX(-50%)", transition: `left .7s ${EASE}` }}>
                <OrderCard i={active} />
              </div>
            </div>

            {/* what happened at this step */}
            <div className="reveal-group mt-6 grid grid-cols-6 gap-4">
              {STEPS.map((s, i) => {
                const on = i === active;
                return (
                  <div key={s.title} className="text-center transition-opacity duration-500" style={{ opacity: on ? 1 : 0.4 }}>
                    <p className="font-display mx-auto max-w-[170px] text-[15.5px] font-semibold leading-snug text-white">{s.title}</p>
                    <div className="grid transition-[grid-template-rows] duration-500" style={{ gridTemplateRows: on ? "1fr" : "0fr", transitionTimingFunction: EASE }}>
                      <div className="overflow-hidden">
                        <p className="mx-auto mt-2 max-w-[180px] text-[13px] leading-relaxed text-white/55">{s.text}</p>
                      </div>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        </Reveal>

        {/* mobile: the order pinned above a step list */}
        <Reveal className="mt-14 lg:hidden">
          <OrderCard i={active} compact />
          <ol className="mt-8 space-y-2">
            {STEPS.map((s, i) => {
              const on = i === active;
              return (
                <li key={s.title}>
                  <button type="button" onClick={() => setActive(i)} className="grid w-full grid-cols-[28px_1fr] items-start gap-3 rounded-[16px] px-3 py-3 text-left transition-colors duration-500" style={{ background: on ? "rgba(255,255,255,.06)" : "transparent" }}>
                    <span className="grid h-7 w-7 place-items-center rounded-full text-[11px] font-medium tabular-nums transition-colors duration-500" style={{ background: i <= active ? "var(--orange)" : "rgba(255,255,255,.1)", color: "#fff" }}>{i + 1}</span>
                    <span>
                      <span className="label-caps block" style={{ color: on ? "var(--orange)" : "rgba(255,255,255,.4)" }}>{s.lane}</span>
                      <span className="font-display mt-1 block text-[16px] font-semibold text-white">{s.title}</span>
                      <span className="grid transition-[grid-template-rows] duration-500" style={{ gridTemplateRows: on ? "1fr" : "0fr" }}>
                        <span className="block overflow-hidden">
                          <span className="mt-1 block text-[13.5px] leading-relaxed text-white/55">{s.text}</span>
                        </span>
                      </span>
                    </span>
                  </button>
                </li>
              );
            })}
          </ol>
        </Reveal>
      </div>
    </section>
  );
}
