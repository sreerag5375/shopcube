"use client";

import Image from "next/image";
import { IMG } from "@/lib/images";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { Reveal } from "@/components/ui/Reveal";
import { useCycle } from "../useCycle";

const TOOLS = ["Customer directory", "Loyalty", "Gift cards", "Email campaigns"];
const STAMPS = 10;

function Cup() {
  return (
    <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="#fff" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden>
      <path d="M4 8h12v6a5 5 0 0 1-5 5H9a5 5 0 0 1-5-5V8Z" />
      <path d="M16 10h2a2.5 2.5 0 0 1 0 5h-2" />
    </svg>
  );
}

/** A loyalty card filling up, then the reward it earns. */
export function LoyaltyB() {
  const [n] = useCycle(STAMPS + 4, 600);
  const stamps = Math.min(n, STAMPS);
  const full = n >= STAMPS;

  return (
    <section id="customers" className="bg-canvas py-20 md:py-28 lg:py-36">
      <div className="container-x">
        <div className="grid items-center gap-12 lg:grid-cols-[0.95fr_1.05fr] lg:gap-16">
          <Reveal className="order-2 lg:order-1">
            <div className="tile relative min-h-[440px] lg:min-h-[560px]">
              <Image src={IMG.cafeRegular} alt="A regular's table in a neighbourhood café" fill sizes="(min-width:1024px) 45vw, 100vw" className="object-cover" />
              <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/10 to-transparent" />
              <div className="absolute inset-x-6 bottom-6 flex items-center gap-3 rounded-[18px] bg-white/95 p-4 backdrop-blur">
                <span className="grid h-10 w-10 shrink-0 place-items-center rounded-full bg-orange text-white">
                  <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" aria-hidden><circle cx="12" cy="8" r="3.6" /><path d="M5 20a7 7 0 0 1 14 0" /></svg>
                </span>
                <div className="min-w-0">
                  <p className="font-display text-[14.5px] font-semibold text-ink">Maya R. · regular</p>
                  <p className="text-[12px] text-muted">Same record at the till and online</p>
                </div>
              </div>
            </div>
          </Reveal>

          <div className="order-1 lg:order-2">
            <SectionHeading
              eyebrow="Customers"
              title={
                <>
                  Turn great experiences{" "}
                  <span className="text-ink/45">into lasting relationships.</span>
                </>
              }
              lede="Every visit lands on the same customer record, so loyalty just happens."
            />

            <Reveal className="mt-14 lg:mt-16" delay={100}>
              <div className="rounded-[28px] bg-ink p-7 text-white shadow-[0_40px_80px_-40px_rgba(0,0,0,.6)]">
                <div className="flex items-start justify-between">
                  <div>
                    <p className="label-caps text-white/45">Loyalty card</p>
                    <p className="font-display mt-1 text-[20px] font-semibold">Maya R.</p>
                  </div>
                  <span className="font-display text-[13px] text-white/50 tabular-nums">{stamps} / {STAMPS}</span>
                </div>

                <div className="mt-6 grid grid-cols-5 gap-3">
                  {Array.from({ length: STAMPS }).map((_, i) => {
                    const on = i < stamps;
                    const newest = i === stamps - 1;
                    return (
                      <span key={i} className="relative grid aspect-square place-items-center rounded-full border transition-all duration-500" style={{ borderColor: on ? "transparent" : "rgba(255,255,255,.18)", background: on ? "var(--orange)" : "rgba(255,255,255,.04)", transform: on ? "scale(1)" : "scale(.9)" }}>
                        {on && <Cup />}
                        {on && newest && !full && <span key={stamps} className="soft-pulse absolute inset-0 rounded-full border border-orange" />}
                      </span>
                    );
                  })}
                </div>

                <div className="grid transition-[grid-template-rows] duration-500" style={{ gridTemplateRows: full ? "1fr" : "0fr" }}>
                  <div className="overflow-hidden">
                    <div className="mt-6 flex items-center gap-3 rounded-[16px] bg-white px-4 py-3 text-ink">
                      <span className="grid h-9 w-9 shrink-0 place-items-center rounded-full bg-orange/10 text-orange">
                        <svg width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" aria-hidden><rect x="3" y="8" width="18" height="12.5" rx="2" /><path d="M3 12.5h18M12 8v12.5" /></svg>
                      </span>
                      <div>
                        <p className="font-display text-[14px] font-semibold">Free coffee unlocked</p>
                        <p className="text-[12px] text-muted">Sent by email · redeem at the till</p>
                      </div>
                    </div>
                  </div>
                </div>
              </div>

              <ul className="reveal-group stagger-fast mt-6 flex flex-wrap gap-2">
                {TOOLS.map((t) => (
                  <li key={t} className="rounded-full border border-ink/12 px-3.5 py-1.5 text-[12.5px] text-ink/65">{t}</li>
                ))}
              </ul>
            </Reveal>
          </div>
        </div>
      </div>
    </section>
  );
}
