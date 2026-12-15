"use client";

import Image from "next/image";
import { useVariant } from "@/components/variant/variantStore";
import { PaymentsB } from "./b/PaymentsB";
import { IMG } from "@/lib/images";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { Reveal } from "@/components/ui/Reveal";

const FLOW = [
  { step: "Order", text: "Placed at the counter, kiosk, table or online." },
  { step: "Pay", text: "Card tapped in person, or paid online at checkout." },
  { step: "Confirm", text: "The payment is recorded against the order instantly." },
  { step: "Report", text: "Takings appear in the owner's daily picture." },
];

function PaymentsA() {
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
              <h3 className="font-display mt-3 text-[28px] font-semibold tracking-[-0.02em] lg:text-[34px]">
                Online payments through Stripe
              </h3>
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
              <h3 className="font-display mt-3 text-[28px] font-semibold tracking-[-0.02em] text-ink lg:text-[34px]">
                Card terminals supplied by ShopCube
              </h3>
              <p className="mt-3 max-w-[420px] text-[15px] leading-relaxed text-muted">
                Tap, chip and contactless at the counter or the table, with every transaction recorded in the same system as the order.
              </p>
            </div>
          </Reveal>
        </div>

        <Reveal className="mt-10 rounded-[var(--radius-surface)] bg-white p-6 lg:p-10" delay={160}>
          <ol className="grid gap-8 sm:grid-cols-2 lg:grid-cols-4">
            {FLOW.map((f, i) => (
              <li key={f.step} className="relative">
                <div className="flex items-center gap-3">
                  <span className="grid h-8 w-8 place-items-center rounded-full bg-orange font-display text-[12px] font-semibold text-white">
                    {i + 1}
                  </span>
                  <span className="font-display text-[19px] font-semibold text-ink">{f.step}</span>
                  {i < FLOW.length - 1 && <span className="hidden h-[1.5px] flex-1 bg-orange/30 lg:block" />}
                </div>
                <p className="mt-3 text-[14.5px] leading-relaxed text-muted">{f.text}</p>
              </li>
            ))}
          </ol>
        </Reveal>
      </div>
    </section>
  );
}

export function Payments() {
  return useVariant() === "b" ? <PaymentsB /> : <PaymentsA />;
}
