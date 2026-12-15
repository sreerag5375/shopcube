"use client";

import Image from "next/image";
import { useVariant } from "@/components/variant/variantStore";
import { BusinessTypesB } from "./b/BusinessTypesB";
import { IMG } from "@/lib/images";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { Reveal } from "@/components/ui/Reveal";

const TYPES = [
  { title: "Restaurants", text: "Table service, kitchen coordination and payments at the table.", img: IMG.restaurant, cls: "lg:col-span-2 lg:row-span-2" },
  { title: "Takeaways", text: "Counter, phone and online orders in one queue.", img: IMG.takeaway },
  { title: "Cafés", text: "Fast counter service and loyal regulars.", img: IMG.cafe },
  { title: "Bars & pubs", text: "Tabs, quick payments and busy evenings.", img: IMG.bar },
  { title: "Multi-location", text: "Consistent operations and one view across sites.", img: IMG.multiLocation },
];

function BusinessTypesA() {
  return (
    <section id="business-types" className="py-28 lg:py-36">
      <div className="container-x">
        <SectionHeading eyebrow="Business types" title="One platform. Different ways of doing business." align="center" />
        <ul className="mt-16 grid gap-5 sm:grid-cols-2 lg:grid-cols-4 lg:auto-rows-[250px]">
          {TYPES.map((t, i) => (
            <Reveal as="li" key={t.title} delay={i * 70} className={`tile group relative aspect-[4/3] lg:aspect-auto ${t.cls ?? ""}`}>
              <Image src={t.img} alt={t.title} fill sizes="(min-width:1024px) 25vw, 50vw" className="object-cover" />
              <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/10 to-transparent" />
              <div className="absolute inset-x-0 bottom-0 p-6">
                <h3 className="font-display text-[24px] font-semibold tracking-[-0.02em] text-white">{t.title}</h3>
                <p className="mt-1 max-w-[320px] text-[14px] text-white/80">{t.text}</p>
              </div>
            </Reveal>
          ))}
        </ul>
      </div>
    </section>
  );
}

export function BusinessTypes() {
  return useVariant() === "b" ? <BusinessTypesB /> : <BusinessTypesA />;
}
