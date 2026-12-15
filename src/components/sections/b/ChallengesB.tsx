"use client";

import { SectionHeading } from "@/components/ui/SectionHeading";
import { Reveal } from "@/components/ui/Reveal";
import { useCycle } from "./useCycle";

const CHALLENGES = [
  { title: "Orders across different channels", text: "Counter, online, kiosk and delivery orders arriving in different places." },
  { title: "Disconnected systems", text: "Separate tools for ordering, payments and reporting that don't talk to each other." },
  { title: "Team coordination", text: "Front-of-house, kitchen and managers working from different information." },
  { title: "Limited business visibility", text: "Decisions made without a clear, timely picture of what is happening." },
];

const INNER = ["Counter", "Online", "Kiosk", "Delivery", "Payments"];
const OUTER = ["Kitchen", "Rota", "Reports", "Loyalty", "Stock", "Refunds", "Menus"];

function Ring({ items, radius, dur, reverse = false, tone }: { items: string[]; radius: number; dur: string; reverse?: boolean; tone: "light" | "dark" }) {
  return (
    <div className={`absolute inset-0 ${reverse ? "orbit-rev" : "orbit"}`} style={{ "--orbit-dur": dur } as React.CSSProperties}>
      {items.map((label, i) => {
        const ang = (i / items.length) * Math.PI * 2 - Math.PI / 2;
        const left = 50 + Math.cos(ang) * radius;
        const top = 50 + Math.sin(ang) * radius;
        return (
          <div key={label} className="absolute -translate-x-1/2 -translate-y-1/2" style={{ left: `${left}%`, top: `${top}%` }}>
            <span
              className={`${reverse ? "orbit" : "orbit-rev"} block whitespace-nowrap rounded-full px-3.5 py-1.5 text-[12.5px] font-medium shadow-[0_10px_30px_-14px_rgba(0,0,0,.4)] ${
                tone === "dark" ? "bg-ink text-white" : "border border-ink/10 bg-white text-ink"
              }`}
              style={{ "--orbit-dur": dur } as React.CSSProperties}
            >
              {label}
            </span>
          </div>
        );
      })}
    </div>
  );
}

/** Variant 02: the "moving parts" literally orbit the business, next to an auto-cycling list. */
export function ChallengesB() {
  const [active, setActive] = useCycle(CHALLENGES.length, 2600);
  return (
    <section className="relative overflow-hidden pt-16 pb-28 lg:pt-20 lg:pb-36" id="challenges">
      <div className="pointer-events-none absolute left-1/2 top-0 h-28 w-[2px] -translate-x-1/2 bg-gradient-to-b from-orange to-orange/0" />
      <div className="container-x">
        <SectionHeading eyebrow="The challenge" title="Running a business means managing a lot of moving parts." className="pt-24" />
        <div className="mt-10 grid items-center gap-12 lg:grid-cols-2 lg:gap-16">
          <Reveal className="relative mx-auto aspect-square w-full max-w-[520px]">
            <div className="absolute inset-[6%] rounded-full border border-dashed border-ink/15" />
            <div className="absolute inset-[24%] rounded-full border border-dashed border-ink/15" />
            <Ring items={OUTER} radius={44} dur="56s" tone="light" />
            <Ring items={INNER} radius={26} dur="36s" reverse tone="dark" />
            <div className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 text-center">
              <span className="soft-pulse absolute inset-0 rounded-full bg-orange/30" />
              <div className="relative grid h-[116px] w-[116px] place-items-center rounded-full bg-orange text-white shadow-[0_20px_50px_-20px_rgba(255,64,0,.8)]">
                <span className="font-display text-[14px] font-semibold leading-tight">
                  Your
                  <br />
                  business
                </span>
              </div>
            </div>
          </Reveal>
          <Reveal delay={120}>
            <ol className="divide-y divide-ink/10">
              {CHALLENGES.map((c, i) => {
                const on = i === active;
                return (
                  <li key={c.title} className="py-5">
                    <button type="button" onClick={() => setActive(i)} className="flex w-full items-start gap-5 text-left">
                      <span className={`font-display pt-1 text-[13px] font-semibold transition-colors ${on ? "text-orange" : "text-ink/35"}`}>0{i + 1}</span>
                      <span className="min-w-0 flex-1">
                        <span className={`font-display block text-[22px] font-semibold tracking-[-0.015em] transition-colors lg:text-[24px] ${on ? "text-ink" : "text-ink/45"}`}>
                          {c.title}
                        </span>
                        <span
                          className="grid transition-[grid-template-rows] duration-500"
                          style={{ gridTemplateRows: on ? "1fr" : "0fr" }}
                        >
                          <span className="block overflow-hidden">
                            <span className="block pt-2 text-[15px] leading-relaxed text-muted">{c.text}</span>
                            <span className="mt-4 block h-[2px] w-full overflow-hidden rounded-full bg-ink/8">
                              {on && <span key={active} className="cycle-bar block h-full bg-orange" style={{ "--cycle-dur": "2.6s" } as React.CSSProperties} />}
                            </span>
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
      </div>
    </section>
  );
}
