"use client";

import Image from "next/image";
import { IMG } from "@/lib/images";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { Reveal } from "@/components/ui/Reveal";
import { useCycle } from "../useCycle";

const PARTNERS = [
  { kicker: "Programme 01", title: "Consultants", line: "Food safety, hospitality and retail specialists advising operators.", cta: "Join as a consultant", href: "https://www.shopcube.co.uk/partners/consultants", photo: IMG.ownerLaptop, pos: "object-[55%_50%]" },
  { kicker: "Programme 02", title: "Vendors & suppliers", line: "Wholesale grocery and food suppliers selling to hospitality.", cta: "Join as a vendor", href: "https://www.shopcube.co.uk/partners/vendors", photo: IMG.supplierProduce, pos: "object-center" },
];
const EASE = "cubic-bezier(.2,.8,.2,1)";

/** Two doors into the programme, each a full photo that opens on hover. */
export function PartnersB() {
  const [active, setActive] = useCycle(PARTNERS.length, 4200);

  return (
    <section id="partners" className="bg-surface py-20 md:py-28 lg:py-36">
      <div className="container-x">
        <div className="flex flex-col gap-8 lg:flex-row lg:items-end lg:justify-between">
          <SectionHeading
            eyebrow="Partner network"
            title={
              <>
                Better hospitality technology,{" "}
                <span className="text-ink/45">together.</span>
              </>
            }
            lede="Two programmes, for the people already in the room when a venue opens or changes hands."
          />
          <Reveal className="shrink-0" delay={120}>
            <a href="https://www.shopcube.co.uk/partners" className="btn btn-primary">Become a partner</a>
          </Reveal>
        </div>

        <Reveal className="mt-14 lg:mt-16">
          <div className="reveal-group flex flex-col gap-4 lg:h-[500px] lg:flex-row">
            {PARTNERS.map((p, i) => {
              const on = i === active;
              return (
                <a
                  key={p.title}
                  href={p.href}
                  onMouseEnter={() => setActive(i)}
                  className="group relative block overflow-hidden rounded-[28px] bg-ink text-white"
                  style={{ flex: on ? "1.6 1 0%" : "1 1 0%", minHeight: 300, transition: `flex 1s ${EASE}` }}
                >
                  <Image src={p.photo} alt="" fill sizes="(min-width:1024px) 60vw, 100vw" className={`object-cover transition-transform duration-[1.4s] ${p.pos}`} style={{ transform: on ? "scale(1)" : "scale(1.06)", transitionTimingFunction: EASE }} />
                  <div className="absolute inset-0" style={{ background: "linear-gradient(to top, rgba(0,0,0,.82), rgba(0,0,0,.2) 55%, rgba(0,0,0,.1))" }} />
                  <div className="absolute inset-0 bg-ink/40 transition-opacity duration-700" style={{ opacity: on ? 0 : 1 }} />

                  <span className="label-caps absolute left-7 top-7 text-white/80">{p.kicker}</span>
                  <span className="absolute right-7 top-7 grid h-10 w-10 place-items-center rounded-full bg-white text-ink transition-transform duration-700" style={{ transform: on ? "rotate(0deg)" : "rotate(-45deg)", transitionTimingFunction: EASE }}>
                    <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden><path d="M5 12h14M13 6l6 6-6 6" /></svg>
                  </span>

                  <div className="absolute inset-x-7 bottom-7">
                    <h3 className="font-display text-[28px] font-semibold tracking-[-0.02em] lg:text-[34px]">{p.title}</h3>
                    <div className="grid transition-[grid-template-rows] duration-700" style={{ gridTemplateRows: on ? "1fr" : "0fr", transitionTimingFunction: EASE }}>
                      <div className="overflow-hidden">
                        <p className="mt-2 max-w-[420px] text-[14.5px] text-white/70">{p.line}</p>
                        <span className="mt-4 inline-flex items-center gap-2 text-[14px] font-medium text-white">
                          {p.cta}
                          <span className="h-px w-8 bg-orange" />
                        </span>
                      </div>
                    </div>
                  </div>
                </a>
              );
            })}
          </div>
        </Reveal>

        <Reveal className="mt-12" delay={120}>
          <p className="max-w-[560px] text-[13.5px] leading-relaxed text-muted">
            These are the partner programmes ShopCube runs today. Anything beyond them is a conversation rather than a published partnership.
          </p>
        </Reveal>
      </div>
    </section>
  );
}
