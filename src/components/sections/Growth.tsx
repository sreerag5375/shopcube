"use client";

import Image from "next/image";
import { useVariant } from "@/components/variant/variantStore";
import { GrowthB } from "./b/GrowthB";
import { IMG } from "@/lib/images";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { Reveal } from "@/components/ui/Reveal";

const JOURNEY = [
  { title: "First visit", text: "A new customer orders and pays. They are added to your customer directory.", tag: "Customer directory" },
  { title: "Joins loyalty", text: "They earn points on the visit and opt in to hear from you.", tag: "Loyalty" },
  { title: "Hears from you", text: "A well-timed message brings them back for something new.", tag: "Marketing" },
  { title: "Shares the experience", text: "They send a gift card to a friend, who becomes a customer too.", tag: "Gift cards" },
  { title: "Keeps returning", text: "Visits, preferences and spend build a clearer picture of your regulars.", tag: "Returning customers" },
];

function GrowthA() {
  return (
    <section id="solutions" className="py-28 lg:py-36">
      <div className="container-x">
        <div className="grid gap-12 lg:grid-cols-[1fr_1.1fr] lg:gap-16">
          <div>
            <SectionHeading
              eyebrow="Customer relationships"
              title="Turn great experiences into lasting relationships."
              lede="One customer record follows every visit, so loyalty, marketing and gift cards work from the same picture of who your customers are."
            />
            <Reveal className="tile relative mt-10 aspect-[4/3]" delay={120}>
              <Image src={IMG.cafeRegular} alt="A regular customer being welcomed at a café" fill sizes="(min-width:1024px) 45vw, 100vw" className="object-cover" />
            </Reveal>
          </div>
          <Reveal delay={140}>
            <ol className="relative border-l-[2px] border-ink/10 pl-8">
              {JOURNEY.map((j, i) => (
                <li key={j.title} className="relative pb-10 last:pb-0">
                  <span
                    className="absolute -left-[41px] top-1 grid h-5 w-5 place-items-center rounded-full border-[2px] border-white bg-orange text-[9px] font-semibold text-white"
                    style={{ boxShadow: "0 0 0 2px rgba(255,64,0,.25)" }}
                  >
                    {i + 1}
                  </span>
                  <span className="label-caps text-orange">{j.tag}</span>
                  <h3 className="font-display mt-2 text-[22px] font-semibold tracking-[-0.015em] text-ink">{j.title}</h3>
                  <p className="mt-2 max-w-[460px] text-[15px] leading-relaxed text-muted">{j.text}</p>
                </li>
              ))}
            </ol>
          </Reveal>
        </div>
      </div>
    </section>
  );
}

export function Growth() {
  return useVariant() === "b" ? <GrowthB /> : <GrowthA />;
}
