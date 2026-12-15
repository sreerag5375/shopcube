"use client";

import Image from "next/image";
import { IMG } from "@/lib/images";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { Reveal } from "@/components/ui/Reveal";
import { useCycle } from "./useCycle";

const TYPES = [
  { title: "Restaurants", text: "Table service, kitchen coordination and payments at the table.", img: IMG.restaurant },
  { title: "Takeaways", text: "Counter, phone and online orders in one queue.", img: IMG.takeaway },
  { title: "Cafés", text: "Fast counter service and loyal regulars.", img: IMG.cafe },
  { title: "Bars & pubs", text: "Tabs, quick payments and busy evenings.", img: IMG.bar },
  { title: "Multi-location", text: "Consistent operations and one view across sites.", img: IMG.multiLocation },
];

/** Variant 02: expanding panels that cycle on their own and open on hover. */
export function BusinessTypesB() {
  const [active, setActive] = useCycle(TYPES.length, 3200);
  return (
    <section id="business-types" className="py-28 lg:py-36">
      <div className="container-x">
        <SectionHeading eyebrow="Business types" title="One platform. Different ways of doing business." align="center" />
        <Reveal className="mt-16">
          <ul className="flex h-[640px] flex-col gap-3 lg:h-[520px] lg:flex-row">
            {TYPES.map((t, i) => {
              const on = i === active;
              return (
                <li
                  key={t.title}
                  onMouseEnter={() => setActive(i)}
                  onFocus={() => setActive(i)}
                  className="tile relative min-h-0 cursor-pointer"
                  style={{ flex: on ? 3.4 : 1, transition: "flex 0.9s cubic-bezier(.2,.8,.2,1)" }}
                >
                  <Image src={t.img} alt={t.title} fill sizes="(min-width:1024px) 60vw, 100vw" className="object-cover" />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/75 via-black/15 to-transparent" style={{ opacity: on ? 1 : 0.85 }} />
                  {/* collapsed: number + vertical title (desktop) */}
                  <div
                    className="absolute bottom-6 left-6 hidden flex-col items-start gap-3 lg:flex"
                    style={{ opacity: on ? 0 : 1, transition: "opacity .4s ease" }}
                  >
                    <h3 className="font-display whitespace-nowrap text-[22px] font-semibold tracking-[-0.02em] text-white" style={{ writingMode: "vertical-rl", transform: "rotate(180deg)" }}>
                      {t.title}
                    </h3>
                    <span className="font-display text-[12px] font-semibold text-white/70">0{i + 1}</span>
                  </div>
                  <div className="absolute inset-x-0 bottom-0 p-6 lg:p-7" style={{ opacity: on ? 1 : undefined, transition: "opacity .5s ease .1s" }}>
                    <div className="lg:transition-opacity lg:duration-500" style={{ opacity: on ? 1 : 0 }}>
                    <span className="font-display text-[12px] font-semibold text-white/70">0{i + 1}</span>
                    <h3 className="font-display mt-1 whitespace-nowrap text-[22px] font-semibold tracking-[-0.02em] text-white lg:text-[28px]">{t.title}</h3>
                    <div className="grid transition-[grid-template-rows] duration-700" style={{ gridTemplateRows: on ? "1fr" : "0fr" }}>
                      <p className="overflow-hidden text-[14.5px] text-white/85" style={{ opacity: on ? 1 : 0, transition: "opacity .5s ease .15s" }}>
                        <span className="block max-w-[360px] pt-2">{t.text}</span>
                      </p>
                    </div>
                    </div>
                  </div>
                </li>
              );
            })}
          </ul>
        </Reveal>
      </div>
    </section>
  );
}
