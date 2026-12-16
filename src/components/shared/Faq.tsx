"use client";

import { useState } from "react";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { Reveal } from "@/components/ui/Reveal";

const QA = [
  {
    q: "What is ShopCube?",
    a: "ShopCube is an all-in-one platform for independent hospitality businesses. It brings your POS till, your own ordering website, kitchen tickets and back office onto one shared system, so an order placed in any of them is the same order everywhere else.",
  },
  {
    q: "What types of hospitality businesses can use ShopCube?",
    a: "Restaurants, takeaways, cafés and coffee shops, bars and pubs, and businesses running more than one site. It is built for independent operators rather than large chains.",
  },
  {
    q: "Can I manage dine-in, takeaway and delivery orders?",
    a: "Yes. Dine-in, takeaway, delivery and pre-orders are all taken from the same till screen, with table management and bill splitting when you are serving at table.",
  },
  {
    q: "Does ShopCube support online ordering?",
    a: "Yes. You get your own ordering website, and orders placed on it arrive on the same till and the same kitchen screens as orders taken in person — no second system to watch.",
  },
  {
    q: "Can customers order using QR codes?",
    a: "Yes. Diners scan the code on their table, browse your menu, order and pay from their own phone.",
  },
  {
    q: "How do orders reach the kitchen?",
    a: "As soon as an order is placed it is routed to the kitchen and split by station, so each section only sees the items it is responsible for.",
  },
  {
    q: "Does ShopCube support kitchen display screens and ticket printers?",
    a: "Both. Orders can land on a kitchen display system or print as kitchen order tickets, with multi-printer routing, station splitting and cooking status updates.",
  },
  {
    q: "How do online payments work?",
    a: "Orders from your website and from QR table ordering are paid by card through Stripe, and the payment stays attached to the order it belongs to, so your takings and your orders always agree.",
  },
  {
    q: "Does ShopCube charge commission on orders?",
    a: "No. ShopCube takes no commission on orders. Card payment processing fees are set by Stripe, not by ShopCube, and are charged separately.",
  },
  {
    q: "Can I use my own domain for online ordering?",
    a: "Yes. Your ordering site can be hosted on your own domain, for example orders.yourbusiness.com.",
  },
  {
    q: "Does ShopCube support multiple locations?",
    a: "Yes. One login covers every branch, staff permissions are set per site, and the revenue dashboard lets you switch between locations. A menu edit reaches every site and the ordering website.",
  },
  {
    q: "What is Food & Safety?",
    a: "Food & Safety is ShopCube's compliance app. It replaces paper logs with digital temperature logging for fridges, freezers, deliveries and cooking, daily opening and closing checks, and records you can pull up by date or report on across sites.",
  },
  {
    q: "Is Food & Safety included in the standard plans?",
    a: "No. Food & Safety is a separate ShopCube product with its own pricing, so it is not part of the Starter, Business or Growth plans.",
  },
  {
    q: "What hardware is supported?",
    a: "ShopCube runs on Sunmi touch screen POS terminals, standard Android tablets, iPads and Windows tills. Receipt printing works with 80mm network (LAN), Bluetooth and Sunmi built-in printers.",
  },
  {
    q: "How do I get started?",
    a: "Book a demo and the ShopCube team will go through your setup with you. Every plan includes a one-off setup fee covering menu setup and staff training.",
  },
];

function Plus({ open }: { open: boolean }) {
  return (
    <span
      className="grid h-9 w-9 shrink-0 place-items-center rounded-full transition-colors duration-300"
      style={{
        background: open ? "var(--orange)" : "rgba(255,255,255,.09)",
        color: open ? "#fff" : "rgba(255,255,255,.65)",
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

/** How many questions show before the reader asks for the rest. */
const VISIBLE = 4;

/** One dark card, one open question at a time, the rest behind a see-all. */
export function Faq({ label = true, firstOpen = false }: { label?: boolean; firstOpen?: boolean }) {
  const [open, setOpen] = useState<number | null>(firstOpen ? 0 : null);
  const [all, setAll] = useState(false);
  const shown = all ? QA : QA.slice(0, VISIBLE);

  return (
    <section id="faq" className="py-20 md:py-28 lg:py-36">
      <div className="container-x">
        <SectionHeading
          eyebrow={label ? "FAQ" : undefined}
          title={
            <>
              Everything you <span className="text-ink/45">need to know.</span>
            </>
          }
          align="center"
          className="mx-auto text-center"
        />

        <Reveal className="mx-auto mt-14 max-w-[920px] lg:mt-16" delay={100}>
          <div className="rounded-[34px] bg-ink p-2.5 shadow-[0_44px_90px_-44px_rgba(0,0,0,.5)] lg:p-3">
            <ul className="reveal-group stagger-fast space-y-2">
              {shown.map((item) => {
                const i = QA.indexOf(item);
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

            {/* the rest of the questions, opened from inside the card */}
            <button
              type="button"
              onClick={() => {
                setAll((v) => !v);
                if (all) setOpen((o) => (o !== null && o >= VISIBLE ? null : o));
              }}
              aria-expanded={all}
              className="group flex w-full items-center justify-center gap-2.5 py-5 text-[14px] font-medium text-white/80 transition-colors duration-300 hover:text-white"
            >
              {all ? "Show fewer" : `See all ${QA.length} questions`}
              <svg
                width="15"
                height="15"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="2.2"
                strokeLinecap="round"
                strokeLinejoin="round"
                aria-hidden
                className="transition-transform duration-500"
                style={{ transform: all ? "rotate(180deg)" : "none" }}
              >
                <path d="m6 9 6 6 6-6" />
              </svg>
            </button>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
