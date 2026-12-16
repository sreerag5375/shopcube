"use client";

import Image from "next/image";
import { IMG } from "@/lib/images";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { Reveal } from "@/components/ui/Reveal";

const AVAILABLE = [
  {
    title: "Temperature logging",
    text: "Fridge, freezer, delivery and cooking temperatures logged in seconds against the parameters you set.",
  },
  {
    title: "Daily checks",
    text: "Opening, closing and monthly checks, plus cooling and hot-hold reminders, in one checklist.",
  },
  {
    title: "Site & staff management",
    text: "Super admins invite site admins, who run their own site's schedules and checks.",
  },
  {
    title: "Logs & reports",
    text: "Pick any date to see everything logged that day, or pull a report across every site.",
  },
];

const CHECKS = [
  { name: "Fridge 1", value: "3°C", done: true },
  { name: "Fridge 2", value: "4°C", done: true },
  { name: "Freezer", value: "−19°C", done: true },
  { name: "Delivery temp", value: "Due", done: false },
];

function Phone() {
  return (
    <div className="w-[248px] rounded-[30px] border border-white/15 bg-ink p-3 shadow-[0_40px_90px_-40px_rgba(0,0,0,.9)]">
      <div className="rounded-[22px] bg-[#111] p-4">
        <div className="flex items-center justify-between">
          <p className="font-display text-[13px] font-semibold text-white">Today&rsquo;s checks</p>
          <span className="rounded-full bg-orange/15 px-2 py-0.5 text-[10px] font-medium text-orange">3 of 4</span>
        </div>
        <p className="mt-1 text-[11px] text-white/40">Kitchen · opening</p>

        <ul className="mt-4 space-y-2">
          {CHECKS.map((c, i) => (
            <li
              key={c.name}
              className="flex items-center justify-between rounded-[12px] border border-white/8 bg-white/[0.04] px-3 py-2.5"
              style={{ opacity: c.done ? 1 : 0.6 }}
            >
              <span className="flex items-center gap-2.5">
                <span
                  className="grid h-[18px] w-[18px] place-items-center rounded-full"
                  style={{ background: c.done ? "var(--orange)" : "transparent", border: c.done ? "none" : "1.5px solid rgba(255,255,255,.25)" }}
                >
                  {c.done && (
                    <svg width="10" height="10" viewBox="0 0 24 24" fill="none" stroke="#fff" strokeWidth="3.4" strokeLinecap="round" strokeLinejoin="round" aria-hidden>
                      <path d="M20 6 9 17l-5-5" />
                    </svg>
                  )}
                </span>
                <span className="text-[12px] text-white/85">{c.name}</span>
              </span>
              <span className="font-display text-[12.5px] font-semibold" style={{ color: c.done ? "#fff" : "rgba(255,255,255,.45)" }}>
                {c.value}
              </span>
              <span className="sr-only">{i + 1}</span>
            </li>
          ))}
        </ul>

        <div className="mt-4 flex h-10 items-center justify-center rounded-full bg-orange text-[12.5px] font-medium text-white">
          Log temperature
        </div>
        <p className="mt-3 text-center text-[10px] text-white/30">Illustrative app screen</p>
      </div>
    </div>
  );
}

function PaperLog() {
  return (
    <div className="w-[190px] -rotate-6 rounded-[14px] bg-[#f6f3ec] p-4 shadow-[0_24px_50px_-30px_rgba(0,0,0,.8)]">
      <p className="text-[10px] font-medium uppercase tracking-[0.14em] text-ink/40">Temperature log</p>
      <div className="mt-3 space-y-2.5">
        {[0, 1, 2, 3, 4].map((i) => (
          <span key={i} className="block h-[6px] rounded-full bg-ink/12" style={{ width: `${92 - i * 11}%` }} />
        ))}
      </div>
      <span className="mt-4 block h-px w-full bg-ink/15" />
      <p className="mt-3 text-[10.5px] text-ink/35">Replaced by the app</p>
    </div>
  );
}

/** Compliance, with its own visual identity: light copy against a dark kitchen panel. */
export function FoodSafety() {
  return (
    <section id="food-safety" className="py-28 lg:py-36">
      <div className="container-x">
        <div className="grid items-center gap-14 lg:grid-cols-[1fr_1.05fr] lg:gap-16">
          <div>
            <SectionHeading
              eyebrow="Food & Safety"
              title={
                <>
                  Food safety compliance,{" "}
                  <span className="text-ink/45">without the paperwork.</span>
                </>
              }
              lede="Keep daily checks, temperature records and cleaning schedules organised digitally — completed in seconds on a phone or tablet, and ready whenever an inspector asks."
            />

            <Reveal className="mt-10" delay={100}>
              <p className="label-caps flex items-center gap-2.5 text-ink/45">
                <span className="h-1.5 w-1.5 rounded-full bg-orange" />
                Available today
              </p>
              <ul className="reveal-group stagger-fast mt-5 grid gap-x-8 gap-y-6 sm:grid-cols-2">
                {AVAILABLE.map((a) => (
                  <li key={a.title}>
                    <h3 className="font-display text-[16px] font-semibold text-ink">{a.title}</h3>
                    <p className="mt-1.5 text-[14px] leading-relaxed text-muted">{a.text}</p>
                  </li>
                ))}
              </ul>
            </Reveal>

            <Reveal className="mt-9" delay={200}>
              <a href="https://www.shopcube.co.uk/tempcheck" className="btn btn-secondary btn-sm">
                Explore Food &amp; Safety
              </a>
            </Reveal>
          </div>

          <Reveal delay={120}>
            <div className="relative overflow-hidden rounded-[30px] bg-ink">
              <Image
                src={IMG.kitchenDisplay}
                alt="A professional kitchen during service"
                fill
                sizes="(min-width:1024px) 50vw, 100vw"
                className="object-cover opacity-30"
              />
              <div className="absolute inset-0 bg-gradient-to-br from-ink/85 via-ink/55 to-ink/90" />
              <div className="relative flex min-h-[520px] items-center justify-center gap-0 px-6 py-14 lg:min-h-[600px]">
                <div className="-mr-14 mt-16 hidden sm:block">
                  <PaperLog />
                </div>
                <Phone />
              </div>
              <span className="absolute left-7 top-7 rounded-full bg-white/10 px-3 py-1.5 text-[11.5px] font-medium text-white/80 backdrop-blur">
                Checks completed on the floor
              </span>
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
