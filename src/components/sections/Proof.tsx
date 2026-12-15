"use client";

import Image from "next/image";
import { useVariant } from "@/components/variant/variantStore";
import { ProofB } from "./b/ProofB";
import { IMG } from "@/lib/images";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { Reveal } from "@/components/ui/Reveal";

const PRINCIPLES = [
  "Designed with hospitality operators, around real service.",
  "One connected record for every order, payment and customer.",
  "Tools for every role: counter, floor, kitchen, manager and owner.",
];

function ProofA() {
  return (
    <section id="about" className="py-28 lg:py-36">
      <div className="container-x">
        <SectionHeading eyebrow="Customer proof" title="Built around real business needs." align="center" />
        <div className="mt-16 grid gap-6 lg:grid-cols-[1.2fr_0.8fr]">
          <Reveal className="tile relative min-h-[420px]">
            <Image src={IMG.proof} alt="A busy restaurant dining room during service" fill sizes="(min-width:1024px) 60vw, 100vw" className="object-cover" />
          </Reveal>
          <Reveal delay={120} className="flex flex-col justify-between rounded-[var(--radius-surface)] border-[1.5px] border-orange/60 p-8 lg:p-10">
            <div>
              <p className="label-caps text-orange">Customer stories</p>
              <p className="font-display mt-4 text-[26px] font-semibold tracking-[-0.02em] text-ink lg:text-[30px]">
                Real stories from the businesses we work with are on their way.
              </p>
              <p className="mt-4 text-[15px] leading-relaxed text-muted">
                We only publish genuine customer stories, figures and names. Until then, here is what ShopCube is built on.
              </p>
            </div>
            <ul className="mt-8 space-y-3">
              {PRINCIPLES.map((p) => (
                <li key={p} className="flex gap-3 text-[15px] text-ink">
                  <span className="mt-[9px] h-1.5 w-1.5 shrink-0 rounded-full bg-orange" />
                  {p}
                </li>
              ))}
            </ul>
          </Reveal>
        </div>
      </div>
    </section>
  );
}

export function Proof() {
  return useVariant() === "b" ? <ProofB /> : <ProofA />;
}
