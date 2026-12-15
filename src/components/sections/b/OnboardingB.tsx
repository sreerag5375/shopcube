"use client";

import { SectionHeading } from "@/components/ui/SectionHeading";
import { Reveal } from "@/components/ui/Reveal";

const STEPS = [
  { n: "01", title: "Understand", note: "How you work today" },
  { n: "02", title: "Configure", note: "Menus, roles, devices" },
  { n: "03", title: "Set up & train", note: "Hardware and team ready" },
  { n: "04", title: "Go live", note: "Support from day one" },
];

/** Variant 02: four steps on one horizontal line, almost no copy. */
export function OnboardingB() {
  return (
    <section id="support" className="bg-surface py-28 lg:py-36">
      <div className="container-x">
        <SectionHeading eyebrow="Onboarding & support" title="From setup to everyday operations, we're here to help." align="center" />
        <Reveal className="relative mt-20">
          <div className="absolute left-[12.5%] right-[12.5%] top-[26px] hidden h-[2px] bg-ink/10 lg:block">
            <div className="grow-x h-full bg-orange" />
          </div>
          <ol className="grid grid-cols-2 gap-y-12 lg:grid-cols-4">
            {STEPS.map((s, i) => (
              <li key={s.n} className="flex flex-col items-center text-center">
                <span
                  className="relative grid h-[54px] w-[54px] place-items-center rounded-full border-[2px] border-orange bg-white font-display text-[15px] font-semibold text-ink"
                  style={{ transitionDelay: `${i * 120}ms` }}
                >
                  {s.n}
                </span>
                <h3 className="font-display mt-5 text-[22px] font-semibold tracking-[-0.015em] text-ink">{s.title}</h3>
                <p className="mt-1 text-[14px] text-muted">{s.note}</p>
              </li>
            ))}
          </ol>
        </Reveal>
        <Reveal className="mt-16 flex justify-center" delay={200}>
          <a href="#demo" className="btn btn-secondary">
            Talk to us
          </a>
        </Reveal>
      </div>
    </section>
  );
}
