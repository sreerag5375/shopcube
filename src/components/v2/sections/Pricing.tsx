import { SectionHeading } from "@/components/ui/SectionHeading";
import Link from "next/link";

const PLANS = [
  {
    name: "Starter",
    blurb: "Everything a single site needs to take orders.",
    year: "£290",
    month: "£29",
    setup: "£99 setup",
    includes: ["POS", "Menu management", "Basic reports"],
    cta: "Get started",
    popular: false,
  },
  {
    name: "Business",
    blurb: "Complete till, online store and back office.",
    year: "£490",
    month: "£49",
    setup: "£100 setup",
    includes: ["POS + Website", "Online ordering", "QR ordering", "Gift cards"],
    cta: "Get started",
    popular: true,
  },
  {
    name: "Growth",
    blurb: "For businesses ready to scale marketing and loyalty.",
    year: "£690",
    month: "£69",
    setup: "£149 setup",
    includes: ["POS + Website", "Loyalty", "Email campaigns", "Gift cards", "QR ordering"],
    cta: "Talk to sales",
    popular: false,
  },
];

function Tick() {
  return (
    <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round" aria-hidden className="mt-[5px] shrink-0 text-orange">
      <path d="M20 6 9 17l-5-5" />
    </svg>
  );
}

/** Pricing taken from the live ShopCube pricing page, in this site's own language. */
export function Pricing() {
  return (
    <section id="pricing" className="bg-surface py-28 lg:py-36">
      <div className="container-x">
        <SectionHeading
          title={
            <>
              Straightforward pricing. <span className="text-ink/45 sm:whitespace-nowrap">No per-order commission.</span>
            </>
          }
          lede="Choose the plan that fits your business today, with room to grow. Priced per site."
          align="center"
          className="mx-auto text-center"
        />

        <div className="reveal-group mt-14 grid gap-5 lg:grid-cols-3">
          {PLANS.map((p) => {
            const dark = p.popular;
            return (
              <div key={p.name}>
                <div
                  className={`lift relative flex h-full flex-col rounded-[28px] p-8 lg:p-9 ${
                    dark ? "bg-ink text-white" : "border border-ink/10 bg-white text-ink"
                  }`}
                >
                  {p.popular && (
                    <span className="absolute right-7 top-8 rounded-full [background:var(--badge,var(--orange))] px-3 py-1.5 text-[11px] font-medium text-(--on-badge,var(--on-accent))">
                      Most popular
                    </span>
                  )}
                  <h3 className="font-display text-[22px] font-semibold tracking-[-0.02em]">{p.name}</h3>
                  <p className={`mt-2 max-w-[240px] text-[14px] leading-relaxed ${dark ? "text-white/55" : "text-muted"}`}>
                    {p.blurb}
                  </p>

                  <div className="mt-8 flex items-end gap-2">
                    <span className="font-display text-[44px] font-semibold leading-none">{p.year}</span>
                    <span className={`pb-1.5 text-[14px] ${dark ? "text-white/50" : "text-muted"}`}>per year</span>
                  </div>
                  <div className="mt-3 flex flex-wrap items-center gap-2">
                    <span className={`rounded-full px-3 py-1.5 text-[12.5px] ${dark ? "bg-white/10 text-white/75" : "bg-surface text-ink/70"}`}>
                      or {p.month}/mo
                    </span>
                    <span className={`rounded-full px-3 py-1.5 text-[12.5px] ${dark ? "bg-white/10 text-white/75" : "bg-surface text-ink/70"}`}>
                      {p.setup}
                    </span>
                  </div>

                  <ul className={`mt-8 space-y-3 border-t pt-7 ${dark ? "border-white/12" : "border-ink/10"}`}>
                    {p.includes.map((inc) => (
                      <li key={inc} className={`flex gap-3 text-[14.5px] ${dark ? "text-white/80" : "text-ink/80"}`}>
                        <Tick />
                        {inc}
                      </li>
                    ))}
                  </ul>

                  <Link
                    href="/contact"
                    className={`btn mt-9 w-full ${dark ? "btn-white" : "btn-secondary"}`}
                  >
                    {p.cta}
                  </Link>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
