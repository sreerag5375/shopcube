import { SectionHeading } from "@/components/ui/SectionHeading";
import { Reveal } from "@/components/ui/Reveal";

const S = {
  fill: "none",
  stroke: "currentColor",
  strokeWidth: 1.6,
  strokeLinecap: "round" as const,
  strokeLinejoin: "round" as const,
};

const I = {
  qr: (
    <svg viewBox="0 0 24 24" width="20" height="20" {...S} aria-hidden>
      <rect x="3" y="3" width="7" height="7" rx="1.5" /><rect x="14" y="3" width="7" height="7" rx="1.5" />
      <rect x="3" y="14" width="7" height="7" rx="1.5" /><path d="M14 14h3v3M21 21h-4M21 17v4" />
    </svg>
  ),
  table: (
    <svg viewBox="0 0 24 24" width="20" height="20" {...S} aria-hidden>
      <rect x="3" y="4.5" width="18" height="15" rx="2.5" /><path d="M3 9.5h18M8.5 9.5v10" />
    </svg>
  ),
  zone: (
    <svg viewBox="0 0 24 24" width="20" height="20" {...S} aria-hidden>
      <path d="M12 21s7-6.1 7-11a7 7 0 1 0-14 0c0 4.9 7 11 7 11Z" /><circle cx="12" cy="10" r="2.6" />
    </svg>
  ),
  card: (
    <svg viewBox="0 0 24 24" width="20" height="20" {...S} aria-hidden>
      <rect x="2.5" y="5" width="19" height="14" rx="2.5" /><path d="M2.5 9.5h19M6 15h4" />
    </svg>
  ),
  gift: (
    <svg viewBox="0 0 24 24" width="20" height="20" {...S} aria-hidden>
      <rect x="3" y="8" width="18" height="12.5" rx="2" /><path d="M3 12.5h18M12 8v12.5" />
      <path d="M12 8c-3.5 0-4.5-1-4.5-2.4A2.1 2.1 0 0 1 12 5.6a2.1 2.1 0 0 1 4.5 0C16.5 7 15.5 8 12 8Z" />
    </svg>
  ),
  receipt: (
    <svg viewBox="0 0 24 24" width="20" height="20" {...S} aria-hidden>
      <path d="M5 3.5h14v17l-2.3-1.6-2.4 1.6-2.3-1.6L9.7 20.5 7.3 18.9 5 20.5Z" /><path d="M8.5 8h7M8.5 11.5h5" />
    </svg>
  ),
  route: (
    <svg viewBox="0 0 24 24" width="20" height="20" {...S} aria-hidden>
      <circle cx="5.5" cy="6" r="2.5" /><circle cx="18.5" cy="6" r="2.5" /><circle cx="12" cy="18.5" r="2.5" />
      <path d="M5.5 8.5v2a2 2 0 0 0 2 2h9a2 2 0 0 0 2-2v-2" /><path d="M12 12.5v3.5" />
    </svg>
  ),
  offline: (
    <svg viewBox="0 0 24 24" width="20" height="20" {...S} aria-hidden>
      <path d="M12 19.5h.01" /><path d="M8.3 15.8a5.2 5.2 0 0 1 7.4 0" /><path d="M4.8 12.3a10.2 10.2 0 0 1 14.4 0" />
      <path d="M3 3l18 18" />
    </svg>
  ),
  stores: (
    <svg viewBox="0 0 24 24" width="20" height="20" {...S} aria-hidden>
      <path d="M4 9.5V20h16V9.5" /><path d="M2.8 9.5 4.6 4h14.8l1.8 5.5a3.1 3.1 0 0 1-5.8 1 3.1 3.1 0 0 1-5.6 0 3.1 3.1 0 0 1-5.8-1Z" />
      <path d="M10 20v-5.5h4V20" />
    </svg>
  ),
  domain: (
    <svg viewBox="0 0 24 24" width="20" height="20" {...S} aria-hidden>
      <circle cx="12" cy="12" r="9" /><path d="M3 12h18" /><path d="M12 3a14 14 0 0 1 0 18 14 14 0 0 1 0-18Z" />
    </svg>
  ),
};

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
    <section id="features" className="py-28 lg:py-36">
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

        <div className="mt-14 space-y-12">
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
