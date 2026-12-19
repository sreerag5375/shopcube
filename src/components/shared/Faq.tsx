"use client";

import { useState } from "react";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { Reveal } from "@/components/ui/Reveal";
import Link from "next/link";

/** The six questions and answers from shopcube.co.uk, in the live site's order. */
const QA = [
  {
    q: "Can ShopCube work on my existing POS hardware or Sunmi devices?",
    a: "Yes. ShopCube is designed to run seamlessly on Sunmi touch screen POS terminals, standard Android tablets, iPads, and Windows tills. Thermal receipt printing supports 80mm network (LAN), Bluetooth, and Sunmi built-in printers.",
  },
  {
    q: "How does live menu & order sync work across POS and website?",
    a: "ShopCube operates on a single real-time cloud database. When you edit a price, add a dish, or toggle an item out-of-stock on your admin dashboard, it instantly updates on your till screen and online ordering website in under one second.",
  },
  {
    q: "Does ShopCube charge per-order commission fees on web orders?",
    a: "No. Unlike aggregators (Deliveroo/JustEat) that charge 20-30% commissions, ShopCube orders on your branded site are 100% commission-free. You only pay standard Stripe card processing fees.",
  },
  {
    q: "Can diners order and pay directly from their table via QR codes?",
    a: "Yes! Diners simply scan the table QR code on their smartphone camera — no app download required. They browse the menu, customise items, pay securely via Stripe/Apple Pay, and the order prints directly in the kitchen marked with their table number.",
  },
  {
    q: "What is Food & Safety and how is it integrated with ShopCube?",
    a: "Food & Safety is ShopCube’s digital food safety compliance module. It replaces paper logbooks with fast digital temperature checks for fridges, freezers, food cooking logs, HACCP checklists, and cleaning schedules — generating inspector-ready PDF reports on demand.",
  },
  {
    q: "Can I connect my own custom web domain?",
    a: "Absolutely. You can point orders.yourbusiness.com or your custom domain straight to your ShopCube ordering store with full SSL encryption and branded logo styling.",
  },
];

function Plus({ open }: { open: boolean }) {
  return (
    <span
      className="grid h-9 w-9 shrink-0 place-items-center rounded-full transition-colors duration-300"
      style={{
        background: open ? "var(--faq-open, var(--orange))" : "rgba(255,255,255,.09)",
        color: open ? "var(--faq-open-icon, var(--on-accent))" : "rgba(255,255,255,.65)",
      }}
    >
      <svg
        width="16"
        height="16"
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.9"
        strokeLinecap="round"
        aria-hidden
        className="transition-transform duration-500"
        style={{ transform: open ? "rotate(45deg)" : "none" }}
      >
        <path d="M12 5v14M5 12h14" />
      </svg>
    </span>
  );
}

/** One dark card holding all six questions, one open at a time, then a line to the team. */
export function Faq({ label = true, firstOpen = false }: { label?: boolean; firstOpen?: boolean }) {
  const [open, setOpen] = useState<number | null>(firstOpen ? 0 : null);

  return (
    <section id="faq" className="py-20 md:py-28 lg:py-36">
      <div className="container-x">
        <SectionHeading
          eyebrow={label ? "FAQ" : undefined}
          title={
            <>
              Everything you need to know. <span className="text-ink/45">Answered clearly.</span>
            </>
          }
          align="center"
          className="mx-auto text-center"
        />

        <Reveal className="mx-auto mt-14 max-w-[920px] lg:mt-16" delay={100}>
          <div className="rounded-[34px] bg-ink p-2.5 shadow-[0_44px_90px_-44px_rgba(0,0,0,.5)] lg:p-3">
            <ul className="reveal-group stagger-fast space-y-2">
              {QA.map((item, i) => {
                const on = open === i;
                return (
                  <li
                    key={item.q}
                    className="overflow-hidden rounded-[26px] transition-colors duration-300"
                    style={{ background: on ? "rgba(255,255,255,.085)" : "rgba(255,255,255,.045)" }}
                  >
                    <button
                      type="button"
                      onClick={() => setOpen(on ? null : i)}
                      aria-expanded={on}
                      className="flex w-full items-center justify-between gap-6 px-6 py-5 text-left lg:px-8 lg:py-6"
                    >
                      <span className="font-display text-[16px] font-medium leading-snug tracking-[-0.01em] text-white lg:text-[17.5px]">
                        {item.q}
                      </span>
                      <Plus open={on} />
                    </button>
                    <div
                      className="grid transition-[grid-template-rows] duration-500 ease-[cubic-bezier(.2,.8,.2,1)]"
                      style={{ gridTemplateRows: on ? "1fr" : "0fr" }}
                    >
                      <div className="overflow-hidden">
                        <p className="px-6 pb-6 pr-16 text-[14.5px] leading-relaxed text-white/60 lg:px-8 lg:pb-7 lg:pr-24">
                          {item.a}
                        </p>
                      </div>
                    </div>
                  </li>
                );
              })}
            </ul>

          </div>

          <p className="mt-8 text-center text-[15px] text-muted">
            Have a question not listed here?{" "}
            <Link
              href="/contact"
              className="font-medium text-ink underline decoration-ink/25 underline-offset-4 transition-colors duration-300 hover:decoration-ink"
            >
              Talk to our team.
            </Link>
          </p>
        </Reveal>
      </div>
    </section>
  );
}
