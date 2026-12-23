"use client";

import Image from "next/image";
import { useRef } from "react";
import { useLineReveal } from "@/components/motion/useLineReveal";
import { Reveal } from "@/components/ui/Reveal";
import { EnquiryForm } from "@/components/site/EnquiryForm";

/**
 * The closing enquiry section, laid out side by side: the title and subtitle on
 * the left above the café, and the form on the right in a frosted frame, standing
 * in the open sky beside it. Same words and form as the centred layout.
 */
export function FinalCtaSplit() {
  const title = useRef<HTMLHeadingElement>(null);
  const follow = useRef<HTMLDivElement>(null);
  useLineReveal(title, { follow });

  return (
    <section
      id="contact"
      className="relative scroll-mt-28 overflow-hidden pt-16 lg:-mt-18 lg:pt-14"
    >
      {/* the café sits on the left of the picture; the form fills the empty sky on its right */}
      <div className="container-x relative z-10 grid items-start gap-10 lg:-mb-[21vw] lg:grid-cols-[minmax(0,1fr)_minmax(0,460px)] lg:gap-16">
        <div className="lg:pt-4">
          <h2 ref={title} data-split className="font-display heading-tight max-w-[560px] text-[40px] font-semibold text-ink sm:text-[52px] lg:text-[64px]">
            Let&apos;s talk about your business.
          </h2>
          <div ref={follow} data-split-follow className="contents">
            <p className="mt-6 max-w-[460px] text-[16px] leading-relaxed text-muted lg:text-[18px]">
              Whether you&apos;re exploring software, hardware, pricing, partnerships or something else, tell us
              what you need.
            </p>
          </div>
        </div>

        <Reveal delay={120}>
          <div className="lg:mt-5 rounded-[36px] border border-white/70 bg-white/45 p-2.5 shadow-[0_50px_90px_-50px_rgba(20,14,40,.5)] backdrop-blur-xl">
            <div className="rounded-[28px] bg-white p-5 sm:p-6">
              <EnquiryForm wideButton />
            </div>
          </div>
        </Reveal>
      </div>

      <div className="relative mt-16 w-full overflow-hidden lg:mt-0">
        <Image
          src="/images/cafe-corner-evening.jpg"
          alt="A café at dusk, its glass front lit from inside, with violet hills behind"
          width={2172}
          height={724}
          sizes="100vw"
          quality={95}
          className="h-auto min-h-[320px] w-full object-cover object-left"
        />
        {/* the picture ends in pure black; this settles it into the footer's own dark */}
        <div className="pointer-events-none absolute inset-x-0 bottom-0 h-[34%] bg-gradient-to-t from-black via-black/60 to-transparent" />
      </div>
    </section>
  );
}
