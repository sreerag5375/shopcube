import { SectionHeading } from "@/components/ui/SectionHeading";
import { Reveal } from "@/components/ui/Reveal";

import { I } from "./icons";

const GROUPS = [
  {
    group: "Ordering and service",
    items: [
      { icon: I.qr, title: "QR table ordering", text: "Diners scan, order and pay without waiting to be served." },
      { icon: I.table, title: "Table reservations", text: "Live table status, booking approvals and deposit handling." },
      { icon: I.zone, title: "Delivery zones", text: "Postcode-based rules with your own fee for each area." },
    ],
  },
  {
    group: "Payments and checkout",
    items: [
      { icon: I.card, title: "Stripe payments", text: "Card payments online and on your POS terminals from day one." },
      { icon: I.gift, title: "Gift cards", text: "Sold, redeemed and tracked across the website and the till." },
      { icon: I.receipt, title: "Receipt printing", text: "Network, Bluetooth or built-in printers, with your own logo." },
    ],
  },
  {
    group: "Kitchen operations",
    items: [
      { icon: I.route, title: "Kitchen ticket routing", text: "Every order reaches the right station, so your team keeps service moving." },
      { icon: I.offline, title: "Offline-ready till", text: "Keeps taking orders through a rush or an internet outage." },
    ],
  },
  {
    group: "Business management",
    items: [
      { icon: I.stores, title: "Multi-store and staff roles", text: "One login for every branch, with permissions set per site." },
      { icon: I.domain, title: "Custom ordering domain", text: "Your ordering site on your own address, such as orders.yourbusiness.com." },
    ],
  },
];

/** The everyday tools, grouped so the list never reads like a spec sheet. */
export function Standard() {
  return (
    <section id="features" className="py-20 md:py-28 lg:py-36">
      <div className="container-x">
        <SectionHeading
          eyebrow="Standard features"
          title={
            <>
              Everything you need. <span className="text-ink/45">No hidden add-on fees.</span>
            </>
          }
          lede="Practical tools for managing orders, payments, customers and the everyday running of a hospitality business."
        />

        <div className="mt-14 space-y-12 lg:mt-16">
          {GROUPS.map((g, gi) => (
            <Reveal key={g.group} delay={gi * 80}>
              <div className="grid gap-6 border-t border-ink/10 pt-8 lg:grid-cols-[220px_1fr] lg:gap-10">
                <h3 className="font-display text-[17px] font-semibold tracking-[-0.01em] text-ink lg:pt-1">
                  {g.group}
                </h3>
                <ul className="reveal-group stagger-fast grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
                  {g.items.map((it) => (
                    <li key={it.title} className="lift rounded-[20px] border border-ink/10 bg-white p-5 hover:border-orange/40">
                      <span className="grid h-10 w-10 place-items-center rounded-[13px] bg-surface text-ink/60">
                        {it.icon}
                      </span>
                      <h4 className="font-display mt-4 text-[15.5px] font-semibold text-ink">{it.title}</h4>
                      <p className="mt-1.5 text-[13.5px] leading-relaxed text-muted">{it.text}</p>
                    </li>
                  ))}
                </ul>
              </div>
            </Reveal>
          ))}
        </div>

        <Reveal className="mt-12" delay={120}>
          <p className="max-w-[720px] text-[13.5px] leading-relaxed text-muted">
            These come with ShopCube plans — the pricing below sets out what each plan includes.
            Food &amp; Safety is a separate ShopCube product with its own pricing, and card processing
            fees are set by Stripe rather than by ShopCube.
          </p>
        </Reveal>
      </div>
    </section>
  );
}
