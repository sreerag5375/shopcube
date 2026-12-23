"use client";

import Image from "next/image";
import { useState } from "react";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { Reveal } from "@/components/ui/Reveal";
import Link from "next/link";
import { RESELLER_TRACK } from "@/lib/site";

const PARTNERS: {
  title: string;
  lead?: string;
  text: string;
  cta: string;
  href: string;
  img: string;
  focus: string;
}[] = [
  {
    title: "Consultants",
    text: "You advise operators on food safety, launches or day-to-day running. Bring ShopCube with you.",
    cta: "Join as a consultant",
    href: "/partners/consultants",
    img: "/images/partner-consultant.jpg",
    focus: "62% 45%",
  },
  {
    title: "Vendors & suppliers",
    text: "You supply food and groceries. Sell directly to the hospitality businesses that need them.",
    cta: "Join as a vendor",
    href: "/partners/vendors",
    img: "/images/partner-vendor.jpg",
    // keeps the supplier and his crate in the narrow closed card, and both people once it opens
    focus: "42% 50%",
  },
  {
    title: "Resellers",
    lead: RESELLER_TRACK.title,
    text: RESELLER_TRACK.text,
    cta: RESELLER_TRACK.cta,
    href: RESELLER_TRACK.href,
    img: RESELLER_TRACK.img,
    focus: "50% 45%",
  },
];

/** The three partner programmes as photo panels; the one you point at opens up. */
export function Partners() {
  const [active, setActive] = useState(0);

  return (
    <section id="partners" className="bg-ink py-28 text-white lg:py-36">
      <div className="container-x">
        <div>
          <SectionHeading
            tone="dark"
            title={
              <>
                Partner with us.{" "}
                <span className="text-white/45">Help hospitality run better.</span>
              </>
            }
          />
        </div>

        <Reveal className="mt-14 lg:mt-16">
          <div className="flex flex-col gap-4 lg:h-[500px] lg:flex-row lg:gap-5">
            {PARTNERS.map((p, i) => {
              const on = i === active;
              return (
                <Link
                  key={p.title}
                  href={p.href}
                  onMouseEnter={() => setActive(i)}
                  onFocus={() => setActive(i)}
                  data-gsap="image parallax"
                  className={`group tile relative flex min-h-[400px] basis-0 flex-col justify-end transition-[flex-grow] duration-700 ease-[cubic-bezier(.2,.8,.2,1)] motion-reduce:transition-none lg:min-h-0 ${
                    on ? "lg:grow-[2.1]" : "lg:grow"
                  }`}
                >
                  <Image src={p.img} alt="" fill sizes="(min-width:1024px) 780px, 100vw" className="object-cover" style={{ objectPosition: p.focus }} />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/85 via-black/30 to-transparent" />

                  <div className="relative p-6 sm:p-8 lg:p-6 xl:p-7">
                    <div className="min-w-0">
                      {/* fixed widths so neither the title nor the copy re-wraps while the panel opens */}
                      <h3 className="font-display text-[26px] font-semibold leading-tight tracking-[-0.02em] lg:w-[170px] lg:text-[28px] xl:w-[200px] xl:text-[30px]">{p.title}</h3>
                      <div className={`grid transition-[grid-template-rows,opacity] duration-500 ${on ? "lg:grid-rows-[1fr] lg:opacity-100" : "lg:grid-rows-[0fr] lg:opacity-0"}`}>
                        <div className="overflow-hidden">
                          {p.lead && <p className="mt-3 text-[16px] font-medium leading-snug text-white lg:w-[340px] xl:w-[400px]">{p.lead}</p>}
                          <p className={`text-[15px] leading-relaxed text-white/75 lg:w-[340px] xl:w-[400px] ${p.lead ? "mt-1.5" : "mt-3"}`}>{p.text}</p>
                          {/* the card's one call to action: a real button, so nothing else on the card looks pressable */}
                          <span className="btn btn-white btn-sm mt-5">
                            {p.cta}
                            <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden className="transition-transform duration-300 group-hover:translate-x-0.5">
                              <path d="M5 12h14M13 6l6 6-6 6" />
                            </svg>
                          </span>
                        </div>
                      </div>
                    </div>
                  </div>
                </Link>
              );
            })}
          </div>
        </Reveal>
      </div>
    </section>
  );
}
