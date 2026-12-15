"use client";

import Image from "next/image";
import { useVariant } from "@/components/variant/variantStore";
import { OnboardingB } from "./b/OnboardingB";
import { IMG } from "@/lib/images";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { Reveal } from "@/components/ui/Reveal";

const STEPS = [
  { title: "Understand the business", text: "We learn how you take orders, serve, cook and settle up today." },
  { title: "Configure the system", text: "Menus, roles, devices and payments are set up around your operation." },
  { title: "Set up hardware and train the team", text: "Devices arrive ready to use and every role knows their part." },
  { title: "Go live and get support", text: "We are there for the first service and whenever you need us after." },
];

function OnboardingA() {
  return (
    <section id="support" className="bg-surface py-28 lg:py-36">
      <div className="container-x">
        <div className="grid gap-12 lg:grid-cols-2 lg:gap-16">
          <div>
            <SectionHeading eyebrow="Onboarding & support" title="From setup to everyday operations, we're here to help." />
            <Reveal className="tile relative mt-10 aspect-[5/4]" delay={100}>
              <Image src={IMG.onboarding} alt="A restaurant team preparing for service" fill sizes="(min-width:1024px) 45vw, 100vw" className="object-cover" />
            </Reveal>
          </div>
          <Reveal delay={140} className="lg:pt-24">
            <ol className="grid gap-4">
              {STEPS.map((s, i) => (
                <li key={s.title} className="flex gap-6 rounded-[22px] bg-white p-6">
                  <span className="font-display text-[14px] font-semibold text-orange">0{i + 1}</span>
                  <div>
                    <h3 className="font-display text-[21px] font-semibold tracking-[-0.015em] text-ink">{s.title}</h3>
                    <p className="mt-1.5 text-[15px] leading-relaxed text-muted">{s.text}</p>
                  </div>
                </li>
              ))}
            </ol>
          </Reveal>
        </div>
      </div>
    </section>
  );
}

export function Onboarding() {
  return useVariant() === "b" ? <OnboardingB /> : <OnboardingA />;
}
