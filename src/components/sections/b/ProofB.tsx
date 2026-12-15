"use client";

import { Reveal } from "@/components/ui/Reveal";

const PRINCIPLES = [
  "Designed with hospitality operators",
  "One record for every order, payment and customer",
  "Tools for every role",
  "Built around real service",
  "Genuine stories only",
];
const ROLES = ["Counter", "Floor", "Kitchen", "Manager", "Owner", "Customer"];

function Strip({ items, reverse = false, dark = false }: { items: string[]; reverse?: boolean; dark?: boolean }) {
  const list = [...items, ...items];
  return (
    <div className="overflow-hidden" aria-hidden>
      <div className={`marquee gap-3 ${reverse ? "marquee-rev" : ""}`} style={{ "--marquee-dur": reverse ? "46s" : "34s" } as React.CSSProperties}>
        {list.map((p, i) => (
          <span
            key={i}
            className={`inline-flex shrink-0 items-center gap-3 rounded-full px-5 py-3 text-[15px] font-medium ${dark ? "bg-ink text-white" : "border border-ink/10 bg-white text-ink"}`}
          >
            <span className="h-2 w-2 rounded-full bg-orange" />
            {p}
          </span>
        ))}
      </div>
    </div>
  );
}

/** Variant 02: a statement band with two marquee strips, deliberately unlike the step layouts around it. */
export function ProofB() {
  return (
    <section id="about" className="overflow-hidden bg-surface-warm py-28 lg:py-36">
      <div className="container-x">
        <Reveal className="mx-auto max-w-[860px] text-center">
          <p className="label-caps flex items-center justify-center gap-3 text-ink/70">
            <span className="inline-block h-2 w-2 rounded-full bg-orange" />
            Customer proof
          </p>
          <h2 className="font-display display-tight mt-6 text-[40px] font-semibold text-ink sm:text-[56px] lg:text-[72px]">
            Built around <span className="text-orange">real</span> business needs.
          </h2>
          <p className="mx-auto mt-6 max-w-[560px] text-[16px] leading-relaxed text-muted lg:text-[17px]">
            Real stories from the businesses we work with are on their way. We only publish genuine customer stories, figures and names.
          </p>
        </Reveal>
      </div>
      <Reveal className="mt-16 space-y-3" delay={120}>
        <Strip items={PRINCIPLES} />
        <Strip items={ROLES} reverse dark />
      </Reveal>
    </section>
  );
}
