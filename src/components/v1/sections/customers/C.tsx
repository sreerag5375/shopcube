"use client";

import { SectionHeading } from "@/components/ui/SectionHeading";
import { Reveal } from "@/components/ui/Reveal";
import { useCycle } from "../useCycle";

const VISITS = [
  { day: "Mon 3", item: "Flat white", via: "Till", pts: 10 },
  { day: "Thu 6", item: "Lunch bowl", via: "Website", pts: 25 },
  { day: "Sat 8", item: "Brunch for two", via: "QR table", pts: 40 },
  { day: "Tue 11", item: "Flat white", via: "Till", pts: 10 },
  { day: "Fri 14", item: "Dinner", via: "Website", pts: 60, tag: "Regular" },
];
const N = VISITS.length;
const centre = (i: number) => ((i + 0.5) / N) * 100;

/** Five visits, one customer record, points adding up along the way. */
export function LoyaltyC() {
  const [active, setActive] = useCycle(N, 1900);
  const total = VISITS.slice(0, active + 1).reduce((a, v) => a + v.pts, 0);

  return (
    <section id="customers" className="bg-surface-warm py-20 md:py-28 lg:py-36">
      <div className="container-x">
        <div className="flex flex-col gap-8 lg:flex-row lg:items-end lg:justify-between">
          <SectionHeading
            eyebrow="Customers"
            title={
              <>
                Turn great experiences{" "}
                <span className="text-ink/45">into lasting relationships.</span>
              </>
            }
            lede="A first visit becomes a fifth, and you can see it happen."
          />
          <Reveal className="shrink-0" delay={120}>
            <div className="inline-flex items-center gap-3 rounded-full bg-ink py-2 pl-2 pr-5 text-white">
              <span className="grid h-9 w-9 place-items-center rounded-full bg-orange">
                <svg width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="#fff" strokeWidth="1.8" aria-hidden><circle cx="12" cy="8" r="3.6" /><path d="M5 20a7 7 0 0 1 14 0" /></svg>
              </span>
              <span className="text-[13px] text-white/60">Maya R.</span>
              <span key={total} className="stage-swap font-display text-[16px] font-semibold tabular-nums">{total} pts</span>
            </div>
          </Reveal>
        </div>

        <Reveal className="mt-14 lg:mt-16">
          <div className="relative">
            {/* the record travelling between visits */}
            <div className="absolute -top-3 z-10 hidden lg:block" style={{ left: `${centre(active)}%`, transform: "translate(-50%,-100%)", transition: "left .8s cubic-bezier(.2,.8,.2,1)" }}>
              <span className="inline-flex items-center gap-2 whitespace-nowrap rounded-full bg-white px-3 py-1.5 text-[11.5px] font-medium text-ink shadow-[0_10px_24px_-12px_rgba(0,0,0,.4)]">
                <span className="h-1.5 w-1.5 rounded-full bg-orange" />
                Same customer record
              </span>
            </div>
            <div className="absolute top-[22px] hidden h-px bg-ink/10 lg:block" style={{ left: `${centre(0)}%`, width: `${centre(N - 1) - centre(0)}%` }}>
              <div className="h-full bg-orange" style={{ width: `${(active / (N - 1)) * 100}%`, transition: "width .8s cubic-bezier(.2,.8,.2,1)" }} />
            </div>

            <ol className="reveal-group grid gap-4 lg:grid-cols-5">
              {VISITS.map((v, i) => {
                const on = i === active;
                const done = i < active;
                return (
                  <li key={v.day} className="relative lg:pt-11">
                    <span
                      className="absolute left-1/2 top-[15px] hidden h-[15px] w-[15px] -translate-x-1/2 rounded-full border-2 transition-all duration-500 lg:block"
                      style={{ background: on || done ? "var(--orange)" : "#fff", borderColor: on || done ? "var(--orange)" : "rgba(28,28,28,.15)", transform: on ? "translateX(-50%) scale(1.35)" : "translateX(-50%)" }}
                    />
                    <button
                      type="button"
                      onClick={() => setActive(i)}
                      className="w-full rounded-[22px] border bg-white p-5 text-left transition-all duration-500"
                      style={{
                        borderColor: on ? "rgba(255,64,0,.5)" : "rgba(28,28,28,.08)",
                        transform: on ? "translateY(-6px)" : "none",
                        boxShadow: on ? "0 28px 50px -30px rgba(0,0,0,.35)" : "none",
                        opacity: on || done ? 1 : 0.55,
                      }}
                    >
                      <div className="flex items-center justify-between">
                        <span className="label-caps text-ink/40">Visit {i + 1}</span>
                        <span className="text-[11.5px] text-muted">{v.day}</span>
                      </div>
                      <p className="font-display mt-3 text-[17px] font-semibold text-ink">{v.item}</p>
                      <p className="mt-0.5 text-[12.5px] text-muted">{v.via}</p>
                      <div className="mt-4 flex items-center justify-between">
                        <span className="rounded-full px-2.5 py-1 text-[11.5px] font-medium transition-colors duration-500 tabular-nums" style={{ background: on || done ? "rgba(255,64,0,.1)" : "rgba(28,28,28,.06)", color: on || done ? "var(--orange)" : "rgba(28,28,28,.5)" }}>
                          +{v.pts} pts
                        </span>
                        {v.tag && (
                          <span className="rounded-full bg-ink px-2.5 py-1 text-[11px] font-medium text-white transition-opacity duration-500" style={{ opacity: on ? 1 : 0 }}>{v.tag}</span>
                        )}
                      </div>
                    </button>
                  </li>
                );
              })}
            </ol>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
