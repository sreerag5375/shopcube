"use client";

import { SectionHeading } from "@/components/ui/SectionHeading";
import { Reveal } from "@/components/ui/Reveal";

const ONLINE = [
  "Checkout on your own ordering website",
  "Pay at the table after scanning the QR code",
  "Card payments processed by Stripe",
  "Every payment stays attached to its order",
];

const IN_PERSON = [
  "Card machines supplied by ShopCube",
  "Take payment at the counter or at the table",
  "Cash and card settled on the same till",
  "Receipt printed or sent to the customer",
];

const JOURNEY = ["Order placed", "Payment taken", "Order marked paid", "Takings in your reports"];

function Check() {
  return (
    <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round" aria-hidden className="mt-[5px] shrink-0 text-orange">
      <path d="M20 6 9 17l-5-5" />
    </svg>
  );
}

function Column({ kicker, title, text, items, dark = false }: { kicker: string; title: string; text: string; items: string[]; dark?: boolean }) {
  return (
    <div
      className={`rounded-[28px] p-8 lg:p-10 ${dark ? "bg-ink text-white" : "border border-ink/10 bg-white text-ink"}`}
    >
      <p className={`label-caps ${dark ? "text-white/55" : "text-ink/45"}`}>{kicker}</p>
      <h3 className="font-display mt-4 text-[26px] font-semibold tracking-[-0.02em] lg:text-[30px]">{title}</h3>
      <p className={`mt-3 text-[15px] leading-relaxed ${dark ? "text-white/60" : "text-muted"}`}>{text}</p>
      <ul className="mt-7 space-y-3.5">
        {items.map((it) => (
          <li key={it} className={`flex gap-3 text-[14.5px] leading-relaxed ${dark ? "text-white/80" : "text-ink/80"}`}>
            <Check />
            {it}
          </li>
        ))}
      </ul>
    </div>
  );
}

/** The two ways money comes in, joined into one journey. */
export function Payments() {
  return (
    <section id="payments" className="py-28 lg:py-36">
      <div className="container-x">
        <SectionHeading
          eyebrow="Payments"
          title={
            <>
              Accept payments online <span className="text-ink/45">and in person.</span>
            </>
          }
          lede="However a customer chooses to pay, the payment belongs to a real order — so your takings, your orders and your reports always agree."
        />

        <div className="reveal-group stagger-slow mt-14 grid gap-5 lg:grid-cols-2">
          <div>
            <Column
              kicker="Online"
              title="Paid before they arrive"
              text="Orders from your website and from QR codes on the table are paid by card through Stripe."
              items={ONLINE}
            />
          </div>
          <div>
            <Column
              dark
              kicker="In person"
              title="Paid at the counter or table"
              text="Card machines supplied by ShopCube sit alongside the till, so service does not change shape."
              items={IN_PERSON}
            />
          </div>
        </div>

        {/* one journey */}
        <Reveal className="mt-5" delay={200}>
          <div className="rounded-[28px] border border-ink/10 bg-surface p-8 lg:p-10">
            <p className="label-caps text-ink/45">One payment journey</p>
            <ol className="mt-7 flex flex-col gap-5 sm:flex-row sm:items-center">
              {JOURNEY.map((j, i) => (
                <li key={j} className="flex flex-1 items-center gap-4">
                  <span className="flex items-center gap-3">
                    <span className="grid h-8 w-8 shrink-0 place-items-center rounded-full bg-ink font-display text-[12px] font-semibold text-white">
                      {i + 1}
                    </span>
                    <span className="text-[14.5px] font-medium text-ink">{j}</span>
                  </span>
                  {i < JOURNEY.length - 1 && (
                    <span className="relative hidden h-px flex-1 bg-ink/15 sm:block">
                      <span
                        className="flow-dot absolute -top-[3px] h-[7px] w-[7px] rounded-full bg-orange"
                        style={{ animationDelay: `${i * 0.4}s` }}
                      />
                    </span>
                  )}
                </li>
              ))}
            </ol>
            <p className="mt-9 max-w-[640px] border-t border-ink/10 pt-6 text-[14px] leading-relaxed text-muted">
              <span className="font-medium text-ink">ShopCube takes no commission on your orders.</span>{" "}
              Card payment processing fees are set by Stripe, not by ShopCube, and are charged separately.
            </p>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
