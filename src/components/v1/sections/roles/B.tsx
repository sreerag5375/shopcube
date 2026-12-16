"use client";

import Image from "next/image";
import { IMG } from "@/lib/images";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { Reveal } from "@/components/ui/Reveal";
import { useCycle } from "../useCycle";

const ROLES = [
  { name: "Owner", line: "Trade, from anywhere.", device: "Phone", photo: IMG.ownerLaptop, pos: "object-[60%_50%]" },
  { name: "Kitchen", line: "Tickets at the pass.", device: "Kitchen screen", photo: IMG.kitchenDisplay, pos: "object-center" },
  { name: "Front of house", line: "Order, serve, take payment.", device: "Till & handheld", photo: IMG.posTerminal, pos: "object-center" },
  { name: "Multi-site", line: "Every branch, one login.", device: "Dashboard", photo: IMG.multiLocation, pos: "object-center" },
];
const EASE = "cubic-bezier(.2,.8,.2,1)";

/** Four roles as expanding photo panels, one team in one strip. */
export function RolesB() {
  const [active, setActive] = useCycle(ROLES.length, 3600);

  return (
    <section id="roles" className="bg-canvas py-20 md:py-28 lg:py-36">
      <div className="container-x">
        <SectionHeading
          eyebrow="Built for every role"
          title={
            <>
              One platform. Every role.{" "}
              <span className="text-ink/45">One connected team.</span>
            </>
          }
          lede="Different jobs, different screens, the same order."
        />

        <Reveal className="mt-14 lg:mt-16">
          <ul className="reveal-group flex flex-col gap-3 lg:h-[520px] lg:flex-row">
            {ROLES.map((r, i) => {
              const on = i === active;
              return (
                <li
                  key={r.name}
                  onMouseEnter={() => setActive(i)}
                  onClick={() => setActive(i)}
                  className="relative cursor-pointer overflow-hidden rounded-[26px] bg-ink"
                  style={{
                    flex: on ? "2.4 1 0%" : "1 1 0%",
                    minHeight: on ? 300 : 96,
                    transition: `flex 1s ${EASE}, min-height 1s ${EASE}`,
                  }}
                >
                  <Image src={r.photo} alt="" fill sizes="(min-width:1024px) 60vw, 100vw" className={`object-cover transition-transform duration-[1.4s] ${r.pos}`} style={{ transform: on ? "scale(1)" : "scale(1.08)", transitionTimingFunction: EASE }} />
                  <div className="absolute inset-0 transition-opacity duration-700" style={{ background: "linear-gradient(to top, rgba(0,0,0,.78), rgba(0,0,0,.15) 55%, rgba(0,0,0,.05))", opacity: on ? 1 : 0.9 }} />
                  <div className="absolute inset-0 bg-ink/55 transition-opacity duration-700" style={{ opacity: on ? 0 : 1 }} />

                  {/* index chip */}
                  <span className="absolute left-5 top-5 grid h-8 w-8 place-items-center rounded-full text-[12px] font-medium transition-colors duration-500" style={{ background: on ? "var(--orange)" : "rgba(255,255,255,.14)", color: "#fff" }}>
                    {String(i + 1).padStart(2, "0")}
                  </span>

                  {/* collapsed label (desktop) */}
                  <span className="font-display absolute bottom-6 left-1/2 hidden -translate-x-1/2 whitespace-nowrap text-[15px] font-semibold text-white/85 transition-opacity duration-500 lg:block" style={{ opacity: on ? 0 : 1, writingMode: "vertical-rl", transform: "translateX(-50%) rotate(180deg)" }}>
                    {r.name}
                  </span>

                  {/* expanded content */}
                  <div className="absolute inset-x-6 bottom-6 transition-all duration-700" style={{ opacity: on ? 1 : 0, transform: on ? "none" : "translateY(14px)", transitionDelay: on ? "0.25s" : "0s", transitionTimingFunction: EASE }}>
                    <span className="inline-flex items-center gap-1.5 rounded-full bg-white/15 px-2.5 py-1 text-[11px] font-medium text-white backdrop-blur">
                      <span className="h-1.5 w-1.5 rounded-full bg-orange" />
                      {r.device}
                    </span>
                    <h3 className="font-display mt-3 text-[26px] font-semibold tracking-[-0.02em] text-white lg:text-[30px]">{r.name}</h3>
                    <p className="mt-1 text-[14.5px] text-white/70">{r.line}</p>
                  </div>
                  {/* mobile label when collapsed */}
                  <span className="font-display absolute left-16 top-[22px] text-[15px] font-semibold text-white/85 transition-opacity duration-500 lg:hidden" style={{ opacity: on ? 0 : 1 }}>{r.name}</span>
                </li>
              );
            })}
          </ul>
        </Reveal>
      </div>
    </section>
  );
}
