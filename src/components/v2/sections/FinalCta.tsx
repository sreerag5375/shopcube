"use client";

import Image from "next/image";
import { useRef } from "react";
import { useLineReveal } from "@/components/motion/useLineReveal";
import Link from "next/link";

/** Centred call to action over the café illustration, fading down into the black footer. */
export function FinalCta() {
  const title = useRef<HTMLHeadingElement>(null);
  const follow = useRef<HTMLDivElement>(null);
  useLineReveal(title, { follow });

  // the page eases into the image's pure white sky, reaching it exactly where the picture starts
  return (
    <section id="demo" className="relative overflow-hidden scroll-mt-28"
      style={{ background: "linear-gradient(var(--color-canvas), #fefefe calc(100% - max(320px, 33.41vw)))" }}>
      <div className="container-x relative z-10 text-center lg:-mb-[72px]">
        <h2 ref={title} data-split className="font-display heading-tight mx-auto max-w-[760px] text-[38px] font-semibold text-ink sm:text-[46px] lg:text-[54px]">
          Ready to bring everything together?
        </h2>
        <div ref={follow} data-split-follow className="contents">
        <p className="mx-auto mt-6 max-w-[520px] text-[16px] leading-relaxed text-muted lg:text-[17px]">
          See how ShopCube can simplify your orders, payments, kitchen operations and everyday
          management.
        </p>
        <Link href="/contact" data-magnetic className="btn btn-primary mt-8">
          Book a personalised demo
        </Link>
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
