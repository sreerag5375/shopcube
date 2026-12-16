"use client";

import Image from "next/image";
import { IMG } from "@/lib/images";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { Reveal } from "@/components/ui/Reveal";
import { useCycle } from "../useCycle";

const PARTNERS = [
  { n: "01", title: "Consultants", who: "Food safety, hospitality and retail specialists", line: "Advise operators on compliance, launches and day-to-day running, with ShopCube as the platform you recommend.", cta: "Join as a consultant", href: "https://www.shopcube.co.uk/partners/consultants", photo: IMG.ownerLaptop, pos: "object-[55%_50%]" },
  { n: "02", title: "Vendors & suppliers", who: "Wholesale grocery and food suppliers", line: "Rice companies, dry-goods merchants and produce wholesalers selling directly to hospitality businesses.", cta: "Join as a vendor", href: "https://www.shopcube.co.uk/partners/vendors", photo: IMG.supplierProduce, pos: "object-center" },
];

/** A numbered list of programmes with the photo following whichever is open. */
export function PartnersC() {
  const [active, setActive] = useCycle(PARTNERS.length, 3800);
  const p = PARTNERS[active];

  return (
    <section id="partners" className="bg-surface-warm py-20 md:py-28 lg:py-36">
      <div className="container-x">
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

        <div className="mt-14 grid items-start gap-12 lg:mt-16 lg:grid-cols-[1.1fr_0.9fr] lg:gap-16">
          <Reveal>
            <ol className="reveal-group divide-y divide-ink/10 border-y border-ink/10">
              {PARTNERS.map((it, i) => {
                const on = i === active;
                return (
                  <li key={it.n} onMouseEnter={() => setActive(i)}>
                    <button type="button" onClick={() => setActive(i)} className="grid w-full grid-cols-[48px_1fr] items-baseline gap-4 py-7 text-left lg:grid-cols-[64px_1fr] lg:py-8" aria-expanded={on}>
                      <span className="font-display text-[14px] tabular-nums transition-colors duration-500" style={{ color: on ? "var(--orange)" : "rgba(28,28,28,.35)" }}>{it.n}</span>
                      <span className="min-w-0">
                        <span className="font-display block text-[30px] font-semibold tracking-[-0.025em] transition-colors duration-500 lg:text-[40px]" style={{ color: on ? "var(--ink)" : "rgba(28,28,28,.4)" }}>{it.title}</span>
                        <span className="grid transition-[grid-template-rows] duration-600 ease-[cubic-bezier(.2,.8,.2,1)]" style={{ gridTemplateRows: on ? "1fr" : "0fr" }}>
                          <span className="block overflow-hidden">
                            <span className="mt-2 block text-[14px] font-medium text-ink/70">{it.who}</span>
                            <span className="mt-2 block max-w-[480px] text-[14.5px] leading-relaxed text-muted">{it.line}</span>
                            <a href={it.href} className="mt-4 inline-flex items-center gap-2 text-[14px] font-medium text-ink transition-colors hover:text-orange">
                              {it.cta}
                              <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden><path d="M5 12h14M13 6l6 6-6 6" /></svg>
                            </a>
                          </span>
                        </span>
                      </span>
                    </button>
                  </li>
                );
              })}
            </ol>
            <a href="https://www.shopcube.co.uk/partners" className="btn btn-primary mt-10">Become a ShopCube partner</a>
          </Reveal>

          <Reveal delay={120}>
            <div className="tile relative h-[320px] bg-ink sm:h-[400px] lg:h-[460px]">
              {PARTNERS.map((it, i) => (
                <Image key={it.n} src={it.photo} alt="" fill sizes="(min-width:1024px) 45vw, 100vw" className={`object-cover transition-opacity duration-700 ${it.pos}`} style={{ opacity: i === active ? 1 : 0 }} />
              ))}
              <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent" />
              <div className="absolute inset-x-6 bottom-6 flex items-center justify-between">
                <span key={p.n} className="stage-swap rounded-full bg-white/90 px-3.5 py-1.5 text-[12px] font-medium text-ink backdrop-blur">Programme {p.n} · {p.title}</span>
                <span className="grid h-10 w-10 place-items-center rounded-full bg-white">
                  <Image src="/images/shopcube-mark.png" alt="" width={256} height={256} className="h-5 w-5" />
                </span>
              </div>
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
