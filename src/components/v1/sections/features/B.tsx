"use client";

import { SectionHeading } from "@/components/ui/SectionHeading";
import { Reveal } from "@/components/ui/Reveal";
import { I } from "./icons";
import { useCycle } from "../useCycle";

const FEATURES = [
  { key: "qr", title: "QR table ordering", text: "Diners scan, order and pay without waiting to be served." },
  { key: "table", title: "Table reservations", text: "Live table status, booking approvals and deposits." },
  { key: "zone", title: "Delivery zones", text: "Postcode rules with your own fee for each area." },
  { key: "card", title: "Stripe payments", text: "Card payments online and on your terminals from day one." },
  { key: "gift", title: "Gift cards", text: "Sold, redeemed and tracked across website and till." },
  { key: "receipt", title: "Receipt printing", text: "Network, Bluetooth or built-in printers, with your logo." },
  { key: "route", title: "Kitchen ticket routing", text: "Every order reaches the right station." },
  { key: "offline", title: "Offline-ready till", text: "Keeps taking orders through a rush or an outage." },
  { key: "stores", title: "Multi-store and staff roles", text: "One login for every branch, permissions per site." },
  { key: "domain", title: "Custom ordering domain", text: "Your ordering site on your own address." },
] as const;
type Key = (typeof FEATURES)[number]["key"];
const N = FEATURES.length;

function Row({ items, reverse, active, onPick }: { items: typeof FEATURES; reverse?: boolean; active: Key; onPick: (k: Key) => void }) {
  const list = [...items, ...items];
  return (
    <div className="group/row overflow-hidden" style={{ maskImage: "linear-gradient(to right, transparent, #000 8%, #000 92%, transparent)", WebkitMaskImage: "linear-gradient(to right, transparent, #000 8%, #000 92%, transparent)" }}>
      <ul className={`marquee ${reverse ? "marquee-rev" : ""} gap-3 py-1.5 [animation-play-state:running] group-hover/row:[animation-play-state:paused]`} style={{ "--marquee-dur": "46s" } as React.CSSProperties}>
        {list.map((f, i) => {
          const on = f.key === active;
          return (
            <li key={`${f.key}-${i}`}>
              <button
                type="button"
                onMouseEnter={() => onPick(f.key)}
                onClick={() => onPick(f.key)}
                className="flex items-center gap-3 whitespace-nowrap rounded-full border py-2.5 pl-3 pr-5 text-[14px] font-medium transition-all duration-500"
                style={{
                  borderColor: on ? "transparent" : "rgba(28,28,28,.1)",
                  background: on ? "var(--ink)" : "#fff",
                  color: on ? "#fff" : "var(--ink)",
                }}
              >
                <span className="grid h-8 w-8 place-items-center rounded-full transition-colors duration-500" style={{ background: on ? "var(--orange)" : "rgba(28,28,28,.06)", color: on ? "#fff" : "rgba(28,28,28,.6)" }}>
                  {I[f.key]}
                </span>
                {f.title}
              </button>
            </li>
          );
        })}
      </ul>
    </div>
  );
}

/** Two drifting rows of features, with a spotlight on whichever one is up. */
export function StandardB() {
  const [idx, setIdx] = useCycle(N, 2800);
  const active = FEATURES[idx];
  const pick = (k: Key) => setIdx(FEATURES.findIndex((f) => f.key === k));

  return (
    <section id="features" className="bg-surface py-20 md:py-28 lg:py-36">
      <div className="container-x">
        <SectionHeading
          eyebrow="Standard features"
          title={
            <>
              Everything you need. <span className="text-ink/45">No hidden add-on fees.</span>
            </>
          }
          lede="Ten everyday tools, included on every plan."
        />
      </div>

      <Reveal className="mt-14 space-y-1 lg:mt-16">
        <Row items={FEATURES.slice(0, 5) as unknown as typeof FEATURES} active={active.key} onPick={pick} />
        <Row items={FEATURES.slice(5) as unknown as typeof FEATURES} reverse active={active.key} onPick={pick} />
      </Reveal>

      <div className="container-x">
        <Reveal className="mt-12" delay={120}>
          <div className="grid items-center gap-6 rounded-[28px] bg-ink p-7 text-white lg:grid-cols-[auto_1fr_auto] lg:gap-10 lg:p-9">
            <span key={active.key} className="stage-swap grid h-16 w-16 shrink-0 place-items-center rounded-[20px] bg-orange text-white [&_svg]:h-7 [&_svg]:w-7">
              {I[active.key]}
            </span>
            <div key={`t-${active.key}`} className="stage-swap min-w-0">
              <p className="label-caps text-white/40">{String(idx + 1).padStart(2, "0")} / {N}</p>
              <h3 className="font-display mt-1.5 text-[24px] font-semibold tracking-[-0.02em] lg:text-[28px]">{active.title}</h3>
              <p className="mt-1.5 max-w-[560px] text-[15px] text-white/60">{active.text}</p>
            </div>
            <div className="flex gap-1.5 lg:flex-col">
              {FEATURES.map((f, i) => (
                <button key={f.key} type="button" aria-label={f.title} onClick={() => setIdx(i)} className="h-1.5 w-5 rounded-full transition-all duration-500 lg:h-1.5 lg:w-6" style={{ background: i === idx ? "var(--orange)" : "rgba(255,255,255,.18)", transform: i === idx ? "scaleX(1.2)" : "none" }} />
              ))}
            </div>
          </div>
          <p className="mt-6 max-w-[720px] text-[13px] leading-relaxed text-muted">
            Included with ShopCube plans. Food &amp; Safety is a separate product and card fees are set by Stripe.
          </p>
        </Reveal>
      </div>
    </section>
  );
}
