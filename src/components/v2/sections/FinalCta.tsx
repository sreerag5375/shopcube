"use client";

import Image from "next/image";
import { useRef } from "react";
import { useLineReveal } from "@/components/motion/useLineReveal";
import { EnquiryForm } from "@/components/site/EnquiryForm";

/** The closing enquiry form over the café illustration, fading down into the black footer. */
export function FinalCta() {
  const title = useRef<HTMLHeadingElement>(null);
  const follow = useRef<HTMLDivElement>(null);
  useLineReveal(title, { follow });

  // the page eases into the image's pure white sky, reaching it exactly where the picture starts
  return (
    <section id="contact" className="relative overflow-hidden scroll-mt-28"
      style={{ background: "linear-gradient(var(--color-canvas), #fefefe calc(100% - max(320px, 33.41vw)))" }}>
      <div className="container-x relative z-10 text-center lg:-mb-[40px]">
        <h2 ref={title} data-split className="font-display heading-tight mx-auto max-w-[760px] text-[38px] font-semibold text-ink sm:text-[46px] lg:text-[54px]">
          Let&apos;s talk about your business.
        </h2>
        <div ref={follow} data-split-follow className="contents">
        <p className="mx-auto mt-6 max-w-[560px] text-[16px] leading-relaxed text-muted lg:text-[17px]">
          Whether you&apos;re exploring software, hardware, pricing, partnerships or something else, tell us
          what you need.
        </p>
        <div className="mx-auto mt-10 max-w-[680px] rounded-[32px] border border-ink/8 bg-white p-5 shadow-[0_40px_80px_-50px_rgba(20,14,40,.45)] sm:p-7">
          <EnquiryForm />
        </div>
        </div>
      </div>

      <div className="relative mt-18 w-full overflow-hidden lg:mt-0">
        <Image
          src="/images/cafe-exterior-evening.png"
          alt="A modern café with a glass front and warm interior lighting, set against violet hills at dusk"
          width={2170}
          height={725}
          sizes="100vw"
          quality={95}
          className="h-auto w-full min-h-[320px] object-cover"
          priority={false}
        />
        {/* bottom fade into the black footer */}
        <div className="pointer-events-none absolute inset-x-0 bottom-0 h-[34%] bg-gradient-to-t from-black via-black/60 to-transparent" />
      </div>
    </section>
  );
}
