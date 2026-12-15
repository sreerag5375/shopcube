"use client";

import Image from "next/image";
import { useVariant } from "@/components/variant/variantStore";
import { ProductsB } from "./b/ProductsB";
import { IMG } from "@/lib/images";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { Reveal } from "@/components/ui/Reveal";

const PRODUCTS = [
  { title: "POS terminals", text: "Fast, familiar ordering at the counter.", img: IMG.posTerminal, span: "lg:col-span-2", ratio: "aspect-[4/3] lg:aspect-auto" },
  { title: "Handheld devices", text: "Take orders and payments at the table.", img: IMG.handheld, ratio: "aspect-[4/3]" },
  { title: "Kitchen displays", text: "Organised tickets, clearer preparation.", img: IMG.kitchenDisplay, ratio: "aspect-[4/3]" },
  { title: "Tablets", text: "Flexible stations for any workflow.", img: IMG.tablet, ratio: "aspect-[4/3]" },
  { title: "Self-service kiosks", text: "Let customers order at their own pace.", img: IMG.kiosk, ratio: "aspect-[4/3]" },
  { title: "Card payment terminals", text: "Tap, chip and contactless in person.", img: IMG.cardTerminal, ratio: "aspect-[4/3]" },
  { title: "Business dashboards", text: "Performance from anywhere.", img: IMG.dashboard, ratio: "aspect-[4/3]" },
];

function ProductsA() {
  return (
    <section id="hardware" className="py-28 lg:py-36">
      <div className="container-x">
        <SectionHeading
          eyebrow="Product experience"
          title="Technology designed around the way your business works."
          lede="Every device runs the same connected platform, so an order placed anywhere is visible everywhere it needs to be."
        />
        <ul className="mt-16 grid gap-5 sm:grid-cols-2 lg:grid-cols-4 lg:auto-rows-[260px]">
          {PRODUCTS.map((p, i) => (
            <Reveal as="li" key={p.title} delay={i * 60} className={`tile relative ${p.span ?? ""} ${p.ratio}`}>
              <Image
                src={p.img}
                alt={p.title}
                fill
                sizes="(min-width: 1024px) 25vw, 50vw"
                className="object-cover"
              />
              <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-black/70 via-black/20 to-transparent p-5 pt-16">
                <h3 className="font-display text-[20px] font-semibold tracking-[-0.015em] text-white">{p.title}</h3>
                <p className="mt-1 text-[13.5px] text-white/80">{p.text}</p>
              </div>
            </Reveal>
          ))}
        </ul>
        <p className="mt-6 text-[12.5px] text-muted">
          Photography shown is temporary placeholder imagery and will be replaced with ShopCube hardware and interfaces.
        </p>
      </div>
    </section>
  );
}

export function Products() {
  return useVariant() === "b" ? <ProductsB /> : <ProductsA />;
}
