"use client";

import Image from "next/image";
import { IMG } from "@/lib/images";
import { Reveal } from "@/components/ui/Reveal";
import { useVariant } from "@/components/variant/variantStore";

/** Variant 02: centred call to action over the café illustration, fading down into the black footer. */
function FinalCtaB() {
  return (
    <section id="demo" className="relative overflow-hidden bg-canvas pt-24 lg:pt-32">
      <Reveal className="container-x relative z-10 text-center lg:-mb-44">
        <h2 className="font-display heading-tight mx-auto max-w-[760px] text-[38px] font-semibold text-ink sm:text-[46px] lg:text-[54px]">
          Ready to bring everything together?
        </h2>
        <a href="mailto:hello@shopcube.example" className="btn btn-primary mt-8">
          Book a personalised demo
        </a>
      </Reveal>

      <div className="relative mt-10 w-full lg:mt-0">
        <Image
          src="/images/cafe-exterior.png"
          alt="The Corner Café, a modern café with glass front and warm interior lighting, set against green hills"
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

function FinalCtaA() {
  return (
    <section id="demo" className="pb-10 pt-10 lg:pb-16">
      <div className="container-x">
        <Reveal className="tile relative min-h-[560px] bg-ink">
          <Image src={IMG.finalCta} alt="A warmly lit restaurant interior in the evening" fill sizes="100vw" className="object-cover opacity-60" priority={false} />
          <div className="absolute inset-0 bg-gradient-to-r from-ink/90 via-ink/50 to-ink/10" />
          <span className="absolute left-0 top-10 h-[2px] w-24 bg-orange lg:top-14" />
          <div className="relative flex min-h-[560px] flex-col justify-center p-8 sm:p-12 lg:p-20">
            <p className="label-caps text-orange">Get started</p>
            <h2 className="font-display display-tight mt-5 max-w-[640px] text-[40px] font-semibold text-white sm:text-[52px] lg:text-[64px]">
              Ready to bring everything together?
            </h2>
            <p className="mt-6 max-w-[480px] text-[16px] leading-relaxed text-white/75 lg:text-[17px]">
              Discover how ShopCube can simplify your operations and help your business work better.
            </p>
            <div className="mt-10 flex flex-wrap gap-3">
              <a href="mailto:hello@shopcube.example" className="btn btn-orange">
                Book a personalised demo
              </a>
              <a href="#story" className="btn border-[1.5px] border-white/30 text-white hover:border-white">
                Watch the story again
              </a>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}

export function FinalCta() {
  const isB = useVariant() === "b";
  return isB ? <FinalCtaB /> : <FinalCtaA />;
}
