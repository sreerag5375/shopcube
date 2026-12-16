"use client";

import { SectionHeading } from "@/components/ui/SectionHeading";
import { Reveal } from "@/components/ui/Reveal";
import { useCycle } from "@/components/shared/useCycle";

export type Step = {
  lane: string;
  title: string;
  text: string;
  icon: React.ReactNode;
};

const S = {
  fill: "none",
  stroke: "currentColor",
  strokeWidth: 1.6,
  strokeLinecap: "round" as const,
  strokeLinejoin: "round" as const,
};

export const STEPS: Step[] = [
  {
    lane: "Customer",
    title: "An order is placed",
    text: "At the table by QR code, at the counter, or on your own ordering website.",
    icon: (
      <svg viewBox="0 0 24 24" width="22" height="22" {...S} aria-hidden>
        <rect x="6" y="2.5" width="12" height="19" rx="2.5" />
        <path d="M10.5 18.5h3" />
        <path d="M9 7h6M9 10h4" />
      </svg>
    ),
  },
  {
    lane: "Front of house",
    title: "The till picks it up",
    text: "Dine-in, takeaway and delivery land in the same queue on one POS screen.",
    icon: (
      <svg viewBox="0 0 24 24" width="22" height="22" {...S} aria-hidden>
        <rect x="2.5" y="4" width="19" height="12" rx="2" />
        <path d="M8 20h8M12 16v4" />
        <path d="M6.5 8h7" />
      </svg>
    ),
  },
  {
    lane: "Kitchen",
    title: "The ticket reaches the right station",
    text: "Orders split by station onto a kitchen screen or a printed kitchen ticket.",
    icon: (
      <svg viewBox="0 0 24 24" width="22" height="22" {...S} aria-hidden>
        <path d="M5 3.5h14v17l-2.3-1.6-2.4 1.6-2.3-1.6L9.7 20.5 7.3 18.9 5 20.5Z" />
        <path d="M8.5 8h7M8.5 11.5h5" />
      </svg>
    ),
  },
  {
    lane: "Kitchen & floor",
    title: "The team prepares and serves",
    text: "Cooking status travels with the order, so nothing is forgotten in the rush.",
    icon: (
      <svg viewBox="0 0 24 24" width="22" height="22" {...S} aria-hidden>
        <path d="M3.5 14.5h17a8.5 8.5 0 0 0-17 0Z" />
        <path d="M2.5 18h19" />
        <path d="M12 5.5V3.5" />
      </svg>
    ),
  },
  {
    lane: "Front of house",
    title: "Payment is recorded",
    text: "Card, cash or online — always taken against the order it belongs to.",
    icon: (
      <svg viewBox="0 0 24 24" width="22" height="22" {...S} aria-hidden>
        <rect x="2.5" y="5" width="19" height="14" rx="2.5" />
        <path d="M2.5 9.5h19" />
        <path d="M6 15h4" />
      </svg>
    ),
  },
  {
    lane: "Owner",
    title: "Your numbers update",
    text: "Sales, orders and reports move on their own. Nobody retypes anything.",
    icon: (
      <svg viewBox="0 0 24 24" width="22" height="22" {...S} aria-hidden>
        <path d="M3.5 20.5h17" />
        <path d="M7 20.5v-7M12 20.5V6M17 20.5v-10" />
      </svg>
    ),
  },
];

const N = STEPS.length;
const centre = (i: number) => ((i + 0.5) / N) * 100;

function Node({ step, i, on, onPick }: { step: Step; i: number; on: boolean; onPick: () => void }) {
  return (
    <button
      type="button"
      onClick={onPick}
      onMouseEnter={onPick}
      className="group flex flex-col items-center text-center"
      aria-current={on}
    >
      <span
        className="grid h-[54px] w-[54px] place-items-center rounded-[17px] transition-all duration-500"
        style={{
          background: on ? "var(--orange)" : "#fff",
          color: on ? "#fff" : "rgba(28,28,28,.55)",
          boxShadow: on ? "0 14px 30px -14px rgba(255,64,0,.75)" : "0 1px 0 rgba(0,0,0,.06)",
          border: on ? "1px solid transparent" : "1px solid rgba(28,28,28,.1)",
          transform: on ? "scale(1.28) translateY(-2px)" : "none",
          transformOrigin: "center",
        }}
      >
        {step.icon}
      </span>
      <span
        className="label-caps mt-5 block transition-colors duration-500"
        style={{ color: on ? "var(--orange)" : "rgba(28,28,28,.42)" }}
      >
        {step.lane}
      </span>
      <span
        className="font-display mt-2 block max-w-[170px] text-[16px] font-semibold leading-snug transition-colors duration-500"
        style={{ color: on ? "var(--ink)" : "rgba(28,28,28,.55)" }}
      >
        {step.title}
      </span>
      <span
        className="mt-2 block max-w-[180px] text-[13.5px] leading-relaxed text-muted transition-opacity duration-500"
        style={{ opacity: on ? 1 : 0.45 }}
      >
        {step.text}
      </span>
      <span className="sr-only">Step {i + 1}</span>
    </button>
  );
}

/** The life of one order, from the customer's tap to the owner's report. */
export function OrderFlow() {
  const [active, setActive] = useCycle(N, 2600);

  return (
    <section id="how-it-works" className="py-20 md:py-28 lg:py-36">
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

        {/* desktop rail */}
        <Reveal className="mt-14 hidden lg:mt-16 lg:block">
          <div className="relative">
            {/* travelling order chip */}
            <div
              className="absolute -top-11 z-10"
              style={{
                left: `${centre(active)}%`,
                transform: "translateX(-50%)",
                transition: "left 0.6s cubic-bezier(.2,.8,.2,1)",
              }}
            >
              <span className="inline-flex items-center gap-2 whitespace-nowrap rounded-full bg-ink px-3.5 py-1.5 text-[12px] font-medium text-white">
                <span className="h-1.5 w-1.5 rounded-full bg-orange" />
                Order #1184
              </span>
            </div>
            {/* rail */}
            <div className="absolute top-[27px] h-[2px] rounded-full bg-ink/10" style={{ left: `${centre(0)}%`, width: `${centre(N - 1) - centre(0)}%` }}>
              <div
                className="h-full rounded-full bg-orange"
                style={{ width: `${(active / (N - 1)) * 100}%`, transition: "width 0.6s cubic-bezier(.2,.8,.2,1)" }}
              />
            </div>
            <div className="reveal-group relative grid grid-cols-6">
              {STEPS.map((s, i) => (
                <Node key={s.title} step={s} i={i} on={i === active} onPick={() => setActive(i)} />
              ))}
            </div>
          </div>
        </Reveal>

        {/* mobile list */}
        <Reveal className="mt-14 lg:hidden">
          <ol className="relative space-y-5 pl-10">
            <span className="absolute left-[26px] top-2 bottom-2 w-px bg-ink/10" />
            {STEPS.map((s, i) => {
              const on = i === active;
              return (
                <li key={s.title} className="relative">
                  <span
                    className="absolute -left-10 top-0 grid h-[54px] w-[54px] place-items-center rounded-[17px] transition-all duration-500"
                    style={{
                      background: on ? "var(--orange)" : "#fff",
                      color: on ? "#fff" : "rgba(28,28,28,.5)",
                      border: on ? "1px solid transparent" : "1px solid rgba(28,28,28,.1)",
                      transform: on ? "scale(1.18)" : "none",
                      transformOrigin: "center",
                    }}
                  >
                    {s.icon}
                  </span>
                  <div className="pl-5" style={{ opacity: on ? 1 : 0.55, transition: "opacity .5s ease" }}>
                    <p className="label-caps" style={{ color: on ? "var(--orange)" : "rgba(28,28,28,.4)" }}>
                      {s.lane}
                    </p>
                    <h3 className="font-display mt-1.5 text-[17px] font-semibold text-ink">{s.title}</h3>
                    <p className="mt-1.5 text-[14px] leading-relaxed text-muted">{s.text}</p>
                  </div>
                </li>
              );
            })}
          </ol>
        </Reveal>
      </div>
    </section>
  );
}
