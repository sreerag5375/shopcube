"use client";

import { SectionHeading } from "@/components/ui/SectionHeading";
import { Reveal } from "@/components/ui/Reveal";
import { useCycle } from "../useCycle";

const EASE = "cubic-bezier(.2,.8,.2,1)";

function OwnerCard({ on }: { on: boolean }) {
  const bars = [44, 58, 50, 72, 64, 90];
  return (
    <>
      <p className="text-[11px] text-white/40">All sites · today</p>
      <p className="font-display mt-1 text-[24px] font-semibold leading-none text-white tabular-nums">{on ? "£4,858.40" : "£4,820.00"}</p>
      <div className="mt-4 flex h-[40px] items-end gap-1.5">
        {bars.map((b, i) => (
          <span key={i} className="flex-1 rounded-t-[3px] transition-all duration-700" style={{ height: `${i === 5 && on ? 100 : b}%`, background: i === 5 ? "var(--orange)" : "rgba(255,255,255,.2)" }} />
        ))}
      </div>
    </>
  );
}
function KitchenCard({ on }: { on: boolean }) {
  return (
    <>
      <div className="flex items-baseline justify-between">
        <span className="font-display text-[14px] font-semibold text-white">#1184</span>
        <span className="font-display text-[12px] tabular-nums" style={{ color: on ? "var(--orange)" : "rgba(255,255,255,.45)" }}>{on ? "0:18" : "4:12"}</span>
      </div>
      <p className="mt-0.5 text-[11px] text-white/40">Table 6 · hot section</p>
      <ul className="mt-3 space-y-1.5 text-[12px] text-white/75"><li>2 × Burger</li><li>1 × Fries</li></ul>
    </>
  );
}
function FohCard({ on }: { on: boolean }) {
  const tables = ["T2", "T4", "T6", "T7", "T9", "T11"];
  return (
    <>
      <p className="text-[11px] text-white/40">Floor · 6 tables</p>
      <div className="mt-3 grid grid-cols-6 gap-1.5">
        {tables.map((t) => {
          const me = t === "T6";
          return (
            <span key={t} className="grid h-9 place-items-center rounded-[9px] text-[10.5px] font-medium transition-colors duration-500" style={{ background: me && on ? "var(--orange)" : me ? "rgba(255,64,0,.3)" : "rgba(255,255,255,.08)", color: "#fff" }}>{t}</span>
          );
        })}
      </div>
      <p className="mt-3 text-[11.5px] text-white/55">{on ? "Table 6 · order sent to kitchen" : "Table 6 · seated"}</p>
    </>
  );
}
function MultiCard({ on }: { on: boolean }) {
  const sites = ["High Street", "Riverside", "Market Row"];
  return (
    <>
      <p className="text-[11px] text-white/40">Locations</p>
      <ul className="mt-3 space-y-2">
        {sites.map((s, i) => (
          <li key={s} className="flex items-center justify-between text-[12px]">
            <span className="text-white/75">{s}</span>
            <span className="flex items-center gap-1.5 text-[10.5px]" style={{ color: i === 0 && on ? "var(--orange)" : "rgba(255,255,255,.4)" }}>
              <span className="h-1.5 w-1.5 rounded-full" style={{ background: i === 0 && on ? "var(--orange)" : "rgba(255,255,255,.25)" }} />
              {i === 0 && on ? "+1 order" : "In sync"}
            </span>
          </li>
        ))}
      </ul>
    </>
  );
}

const ROLES = [
  { name: "Business owner", sees: "sees the sale land", card: OwnerCard, pos: "lg:col-start-1 lg:row-start-1" },
  { name: "Kitchen", sees: "gets the ticket", card: KitchenCard, pos: "lg:col-start-3 lg:row-start-1" },
  { name: "Front of house", sees: "took the order", card: FohCard, pos: "lg:col-start-1 lg:row-start-2" },
  { name: "Multi-site manager", sees: "sees every branch", card: MultiCard, pos: "lg:col-start-3 lg:row-start-2" },
];
// where each card's connector meets the centre, in the 100×100 SVG space
const LINES = ["M37.5 44 C35 44 36 25 33.6 25", "M62.5 44 C65 44 64 25 66.4 25", "M37.5 56 C35 56 36 75 33.6 75", "M62.5 56 C65 56 64 75 66.4 75"];

/** One order in the middle; four roles around it, each seeing their own slice. */
export function RolesC() {
  const [active, setActive] = useCycle(ROLES.length, 2600);

  return (
    <section id="roles" className="bg-ink py-20 text-white md:py-28 lg:py-36">
      <div className="container-x">
        <SectionHeading
          eyebrow="Built for every role"
          title={
            <>
              One platform. Every role.{" "}
              <span className="text-white/45">One connected team.</span>
            </>
          }
          lede="One order. Four people. Nobody asks what happened to it."
          tone="dark"
          align="center"
          className="mx-auto text-center"
        />

        <Reveal className="mt-14 lg:mt-16">
          <div className="relative mx-auto max-w-[1040px]">
            {/* connectors (desktop) */}
            <svg viewBox="0 0 100 100" preserveAspectRatio="none" className="pointer-events-none absolute inset-0 hidden h-full w-full lg:block" aria-hidden>
              {LINES.map((d, i) => (
                <path key={d} d={d} fill="none" vectorEffect="non-scaling-stroke" strokeWidth="1.5" stroke={i === active ? "var(--orange)" : "rgba(255,255,255,.12)"} className={i === active ? "dash-flow" : ""} style={{ transition: "stroke .5s" }} />
              ))}
            </svg>

            <div className="grid gap-4 lg:grid-cols-[1fr_260px_1fr] lg:grid-rows-2 lg:gap-x-10 lg:gap-y-10">
              {/* centre order */}
              <div className="order-first flex items-center justify-center lg:order-none lg:col-start-2 lg:row-span-2 lg:row-start-1">
                <div className="relative rounded-[26px] bg-white p-6 text-ink shadow-[0_40px_90px_-40px_rgba(255,64,0,.45)]">
                  <p className="label-caps text-ink/45">Order</p>
                  <p className="font-display mt-1 text-[30px] font-semibold tracking-[-0.02em]">#1184</p>
                  <p className="text-[13px] text-muted">Table 6 · £38.40</p>
                  <ul className="mt-4 space-y-1 text-[12.5px] text-ink/70"><li>2 × Burger</li><li>1 × Fries</li></ul>
                  <p key={active} className="stage-swap mt-5 rounded-full bg-orange/10 px-3 py-1.5 text-[12px] font-medium text-orange">
                    {ROLES[active].name} {ROLES[active].sees}
                  </p>
                </div>
              </div>

              {ROLES.map((r, i) => {
                const on = i === active;
                const Card = r.card;
                return (
                  <div
                    key={r.name}
                    onMouseEnter={() => setActive(i)}
                    className={`relative rounded-[22px] border p-5 transition-all duration-700 ${r.pos}`}
                    style={{
                      borderColor: on ? "rgba(255,64,0,.55)" : "rgba(255,255,255,.1)",
                      background: on ? "rgba(255,255,255,.06)" : "rgba(255,255,255,.03)",
                      boxShadow: on ? "0 30px 60px -30px rgba(255,64,0,.5)" : "none",
                      transitionTimingFunction: EASE,
                    }}
                  >
                    <div className="mb-4 flex items-center justify-between">
                      <span className="font-display text-[15px] font-semibold">{r.name}</span>
                      <span className="h-2 w-2 rounded-full transition-colors duration-500" style={{ background: on ? "var(--orange)" : "rgba(255,255,255,.2)" }} />
                    </div>
                    <div className="rounded-[16px] bg-[#141414] p-4">
                      <Card on={on} />
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
