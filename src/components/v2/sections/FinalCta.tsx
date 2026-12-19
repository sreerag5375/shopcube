"use client";

import Image from "next/image";
import { useRef } from "react";
import { useLineReveal } from "@/components/motion/useLineReveal";
import { useTheme } from "@/components/theme/themeStore";

/** Centred call to action over the café illustration, fading down into the black footer. */
export function FinalCta() {
  const theme = useTheme();
  const title = useRef<HTMLHeadingElement>(null);
  const follow = useRef<HTMLDivElement>(null);
  useLineReveal(title, { follow });

  return (
    <section id="demo" className="relative overflow-hidden bg-canvas scroll-mt-28">
      <div className="container-x relative z-10 text-center lg:-mb-[72px]">
        <h2 ref={title} data-split className="font-display heading-tight mx-auto max-w-[760px] text-[38px] font-semibold text-ink sm:text-[46px] lg:text-[54px]">
          Ready to bring everything together?
        </h2>
        <div ref={follow} data-split-follow className="contents">
        <p className="mx-auto mt-6 max-w-[520px] text-[16px] leading-relaxed text-muted lg:text-[17px]">
          See how ShopCube can simplify your orders, payments, kitchen operations and everyday
          management.
        </p>
        <a href="https://www.shopcube.co.uk/contact" data-magnetic className="btn btn-primary mt-8">
          Book a personalised demo
        </a>
        </div>
      </div>

      <div data-gsap="parallax" className="relative mt-18 w-full overflow-hidden lg:mt-0">
        <Image
          src={theme === "4" ? "/images/cafe-exterior-dusk.png" : "/images/cafe-exterior.png"}
          alt={
            theme === "4"
              ? "The Corner Café, a modern café with glass front and warm interior lighting, set against violet hills at dusk"
              : "The Corner Café, a modern café with glass front and warm interior lighting, set against green hills"
          }
          width={2172}
          height={724}
          sizes="100vw"
          className="h-auto w-full min-h-[320px] object-cover"
          priority={false}
        />
        {/* top fade from the canvas so the headline sits in the sky */}
        <div className="pointer-events-none absolute inset-x-0 top-0 h-[24%] bg-gradient-to-b from-canvas via-canvas/70 to-transparent lg:h-[46%]" />
        {/* bottom fade into the black footer */}
        <div className="pointer-events-none absolute inset-x-0 bottom-0 h-[34%] bg-gradient-to-t from-black via-black/60 to-transparent" />
      </div>
    </section>
  );
}
