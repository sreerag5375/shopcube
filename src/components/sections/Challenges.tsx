"use client";

import Image from "next/image";
import { IMG } from "@/lib/images";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { Reveal } from "@/components/ui/Reveal";
import { useVariant } from "@/components/variant/variantStore";
import { ChallengesB } from "./b/ChallengesB";

const CHALLENGES = [
  {
    title: "Orders across different channels",
    text: "Counter, online, kiosk and delivery orders arriving in different places.",
    img: IMG.ordersChannels,
    alt: "A customer ordering at a café counter",
  },
  {
    title: "Disconnected systems",
    text: "Separate tools for ordering, payments and reporting that don't talk to each other.",
    img: IMG.disconnected,
    alt: "A payment terminal on a restaurant counter",
  },
  {
    title: "Team coordination",
    text: "Front-of-house, kitchen and managers working from different information.",
    img: IMG.teamCoordination,
    alt: "Restaurant staff working together during service",
  },
  {
    title: "Limited business visibility",
    text: "Decisions made without a clear, timely picture of what is happening.",
    img: IMG.visibility,
    alt: "A laptop showing business performance charts",
  },
];

function ChallengesA() {
  return (
    <section className="relative pt-16 pb-28 lg:pt-20 lg:pb-36" id="challenges">
      {/* The orange line continues briefly out of the 3D story */}
      <div className="pointer-events-none absolute left-1/2 top-0 h-28 w-[2px] -translate-x-1/2 bg-gradient-to-b from-orange to-orange/0" />
      <div className="container-x">
        <SectionHeading
          eyebrow="The challenge"
          title="Running a business means managing a lot of moving parts."
          align="center"
          className="pt-24"
        />
        <ul className="mt-16 grid gap-x-6 gap-y-12 sm:grid-cols-2 lg:grid-cols-4 lg:gap-y-0">
          {CHALLENGES.map((c, i) => (
            <Reveal as="li" key={c.title} delay={i * 90}>
              <figure className="tile relative aspect-[4/5]">
                <Image src={c.img} alt={c.alt} fill sizes="(min-width: 1024px) 25vw, 50vw" className="object-cover" />
                <span className="absolute left-4 top-4 grid h-8 w-8 place-items-center rounded-full bg-white/90 font-display text-[12px] font-semibold text-ink backdrop-blur">
                  0{i + 1}
                </span>
              </figure>
              <h3 className="font-display mt-5 text-[21px] font-semibold tracking-[-0.015em] text-ink">
                {c.title}
              </h3>
              <p className="mt-2 text-[15px] leading-relaxed text-muted">{c.text}</p>
            </Reveal>
          ))}
        </ul>
      </div>
    </section>
  );
}

export function Challenges() {
  return useVariant() === "b" ? <ChallengesB /> : <ChallengesA />;
}
