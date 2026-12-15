"use client";

import Image from "next/image";
import { Fragment } from "react";
import { IMG } from "@/lib/images";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { Reveal } from "@/components/ui/Reveal";

const FLOW = ["Order", "Pay", "Confirm", "Report"];

/** Variant 02: same two payment tiles, with the four-step flow reduced to one animated line. */
export function PaymentsB() {
  return (
    <section id="payments" className="bg-surface py-28 lg:py-36">
      <div className="container-x">
        <SectionHeading eyebrow="Payments" title="A simpler way to accept payments." />
        <div className="mt-16 grid gap-6 lg:grid-cols-2">
          <Reveal className="tile relative min-h-[460px] bg-ink text-white">
            <Image src={IMG.onlineCheckout} alt="A customer completing a payment on a smartphone" fill sizes="(min-width:1024px) 50vw, 100vw" className="object-cover opacity-70" />
            <div className="absolute inset-0 bg-gradient-to-t from-ink via-ink/40 to-transparent" />
            <div className="relative flex h-full flex-col justify-end p-8 lg:p-10">
              <p className="label-caps text-orange">Online</p>
              <h3 className="font-display mt-3 text-[28px] font-semibold tracking-[-0.02em] lg:text-[34px]">Online payments through Stripe</h3>
              <p className="mt-3 max-w-[420px] text-[15px] leading-relaxed text-white/75">
                Customers ordering online or from their phone pay at checkout. Payments are processed through Stripe and tied to the order.
              </p>
            </div>
          </Reveal>
          <Reveal className="tile relative min-h-[460px] bg-white" delay={120}>
            <Image src={IMG.cardTap} alt="A customer tapping a card on a payment terminal" fill sizes="(min-width:1024px) 50vw, 100vw" className="object-cover" />
            <div className="absolute inset-0 bg-gradient-to-t from-white via-white/50 to-transparent" />
            <div className="relative flex h-full flex-col justify-end p-8 lg:p-10">
              <p className="label-caps text-orange">In person</p>
              <h3 className="font-display mt-3 text-[28px] font-semibold tracking-[-0.02em] text-ink lg:text-[34px]">Card terminals supplied by ShopCube</h3>
              <p className="mt-3 max-w-[420px] text-[15px] leading-relaxed text-muted">
                Tap, chip and contactless at the counter or the table, with every transaction recorded in the same system as the order.
              </p>
            </div>
          </Reveal>
        </div>

        <Reveal className="mt-8 flex flex-wrap items-center justify-center gap-x-2 gap-y-3" delay={160}>
          {FLOW.map((step, i) => (
            <Fragment key={step}>
              <span className="inline-flex items-center gap-2.5 rounded-full border border-ink/10 bg-white px-4 py-2 text-[14px] font-medium text-ink">
                <span className="grid h-5 w-5 place-items-center rounded-full bg-orange text-[10px] font-semibold text-white">{i + 1}</span>
                {step}
              </span>
              {i < FLOW.length - 1 && (
                <span className="relative hidden h-[1.5px] w-12 bg-ink/12 sm:block" aria-hidden>
                  <span className="flow-dot absolute top-1/2 h-2 w-2 -translate-x-1/2 -translate-y-1/2 rounded-full bg-orange" style={{ animationDelay: `${i * 0.35}s` }} />
                </span>
              )}
            </Fragment>
          ))}
          <span className="ml-3 text-[13px] text-muted">Every payment is recorded against its order.</span>
        </Reveal>
      </div>
    </section>
  );
}
