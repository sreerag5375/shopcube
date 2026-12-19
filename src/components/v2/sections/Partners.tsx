"use client";

import Image from "next/image";
import { useState } from "react";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { Reveal } from "@/components/ui/Reveal";

const PARTNERS = [
  {
    title: "Consultants",
    text: "You advise operators on food safety, launches or day-to-day running. Bring ShopCube with you.",
    cta: "Join as a consultant",
    href: "https://www.shopcube.co.uk/partners/consultants",
    img: "/images/partner-consultant.jpg",
    focus: "62% 40%",
  },
  {
    title: "Vendors & suppliers",
    text: "You supply food and groceries. Sell directly to the hospitality businesses that need them.",
    cta: "Join as a vendor",
    href: "https://www.shopcube.co.uk/partners/vendors",
    img: "/images/partner-vendor.jpg",
    focus: "52% 35%",
  },
];

/** The two partner programmes as photo panels; the one you point at opens up. */
export function Partners() {
  const [active, setActive] = useState(0);

  return (
    <section id="partners" className="bg-ink py-28 text-white lg:py-36">
      <div className="container-x">
        <div className="flex flex-col gap-8 lg:flex-row lg:items-center lg:justify-between">
          <SectionHeading
            tone="dark"
            title={
              <>
                Partner with us.{" "}
                <span className="text-white/45">Help hospitality run better.</span>
              </>
            }
          />
          <Reveal className="shrink-0" delay={120}>
            <a href="https://www.shopcube.co.uk/partners" data-magnetic className="btn btn-orange btn-white">
              Become a partner
            </a>
          </Reveal>
        </div>

        <Reveal className="mt-14 lg:mt-16">
          <div className="flex flex-col gap-4 lg:h-[500px] lg:flex-row lg:gap-5">
            {PARTNERS.map((p, i) => {
              const on = i === active;
              return (
                <a
                  key={p.title}
                  href={p.href}
                  onMouseEnter={() => setActive(i)}
                  onFocus={() => setActive(i)}
                  data-gsap="image parallax"
                  className={`group tile relative flex min-h-[400px] basis-0 flex-col justify-end transition-[flex-grow] duration-700 ease-[cubic-bezier(.2,.8,.2,1)] motion-reduce:transition-none lg:min-h-0 ${
                    on ? "lg:grow-[1.9]" : "lg:grow"
                  }`}
                >
                  <Image src={p.img} alt="" fill sizes="(min-width:1024px) 780px, 100vw" className="object-cover" style={{ objectPosition: p.focus }} />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/85 via-black/30 to-transparent" />

                  <div className="relative flex items-end justify-between gap-6 p-6 sm:p-8">
                    <div className="min-w-0">
                      <h3 className="font-display text-[26px] font-semibold leading-tight tracking-[-0.02em] lg:whitespace-nowrap lg:text-[32px]">{p.title}</h3>
                      {/* fixed width so the copy never re-wraps while the panel opens */}
                      <div className={`grid transition-[grid-template-rows,opacity] duration-500 ${on ? "lg:grid-rows-[1fr] lg:opacity-100" : "lg:grid-rows-[0fr] lg:opacity-0"}`}>
                        <div className="overflow-hidden">
                          <p className="mt-3 text-[15px] leading-relaxed text-white/75 lg:w-[400px]">{p.text}</p>
                          <p className="mt-4 text-[15px] font-medium">{p.cta}</p>
                        </div>
                      </div>
                    </div>
                    <span className={`grid h-12 w-12 shrink-0 place-items-center rounded-full transition-colors duration-500 ${on ? "bg-orange text-on-accent" : "bg-orange text-on-accent lg:bg-white/20 lg:text-white"}`}>
                      <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden>
                        <path d="M7 17 17 7M8.500 7H17v8.500" />
                      </svg>
                    </span>
                  </div>
                </a>
              );
            })}
          </div>
        </Reveal>
      </div>
    </section>
  );
}
