"use client";

import Image from "next/image";
import { IMG } from "@/lib/images";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { Reveal } from "@/components/ui/Reveal";
import { useCycle } from "@/components/shared/useCycle";
import { CustomerPhone } from "./CustomerPhone";

const MOMENTS = [
  { title: "They order", tool: "Online ordering" },
  { title: "They join", tool: "Loyalty" },
  { title: "They get a treat", tool: "Gift cards & rewards" },
  { title: "They come back", tool: "Email campaigns" },
];

/** One customer's journey, told by the screen of their phone. */
export function Loyalty() {
  const [active, setActive] = useCycle(MOMENTS.length, 4400);

  return (
    <section id="customers" className="bg-ink py-28 text-white lg:py-36">
      <div className="container-x grid items-center gap-14 lg:grid-cols-2 lg:gap-16">
        <div>
          <SectionHeading
            tone="dark"
            title={
              <>
                Turn great experiences{" "}
                <span className="text-white/45">into lasting relationships.</span>
              </>
            }
          />
          <Reveal className="mt-10 lg:mt-12">
            <ul>
              {MOMENTS.map((m, i) => {
                const on = i === active;
                return (
                  <li key={m.title} className="border-t border-white/12 last:border-b">
                    <button type="button" onClick={() => setActive(i)} aria-pressed={on} className="flex w-full items-center gap-4 py-5 text-left">
                      <span className={`h-2.5 w-2.5 shrink-0 rounded-full transition-all duration-500 ${on ? "scale-125 bg-orange" : i < active ? "bg-orange/50" : "bg-white/20"}`} />
                      <span className={`font-display flex-1 text-[20px] font-semibold transition-colors duration-500 lg:text-[23px] ${on ? "text-white" : "text-white/45"}`}>
                        {m.title}
                      </span>
                      <span className={`text-right text-[13px] transition-colors duration-500 ${on ? "text-orange" : "text-white/45"}`}>{m.tool}</span>
                    </button>
                  </li>
                );
              })}
            </ul>
          </Reveal>
        </div>

        <Reveal delay={120}>
          <div className="tile relative flex h-[560px] justify-center overflow-hidden lg:h-[600px]">
            <Image src={IMG.cafeRegular} alt="" fill sizes="(min-width:1024px) 50vw, 100vw" className="object-cover" />
            <div className="absolute inset-0 bg-black/45" />
            {/* the phone runs off the bottom edge of the photo */}
            <div className="absolute top-10 lg:top-12">
              <CustomerPhone active={active} />
            </div>
          </div>
          <p className="mt-4 text-[12.5px] text-white/50">Illustrative customer and screens.</p>
        </Reveal>
      </div>
    </section>
  );
}
