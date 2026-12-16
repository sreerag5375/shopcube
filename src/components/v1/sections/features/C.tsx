import Image from "next/image";
import { IMG } from "@/lib/images";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { Reveal } from "@/components/ui/Reveal";
import { I } from "./icons";

type Tile = {
  key: keyof typeof I;
  title: string;
  text: string;
  span: string;
  tone?: "dark" | "orange" | "photo";
};

const TILES: Tile[] = [
  { key: "qr", title: "QR table ordering", text: "Diners scan, order and pay without waiting to be served.", span: "sm:col-span-2 sm:row-span-2", tone: "dark" },
  { key: "card", title: "Stripe payments", text: "Online and on your terminals, from day one.", span: "", tone: "orange" },
  { key: "table", title: "Table reservations", text: "Live table status, approvals and deposits.", span: "" },
  { key: "route", title: "Kitchen ticket routing", text: "Every order reaches the right station.", span: "" },
  { key: "offline", title: "Offline-ready till", text: "Keeps taking orders through an outage.", span: "" },
  { key: "stores", title: "Multi-store and staff roles", text: "One login for every branch, permissions per site.", span: "sm:col-span-2", tone: "photo" },
  { key: "gift", title: "Gift cards", text: "Sold and redeemed on the website and at the till.", span: "" },
  { key: "zone", title: "Delivery zones", text: "Postcode rules with your own fee per area.", span: "" },
  { key: "receipt", title: "Receipt printing", text: "Network, Bluetooth or built-in, with your logo.", span: "sm:col-span-2" },
  { key: "domain", title: "Custom ordering domain", text: "orders.yourbusiness.com, not ours.", span: "sm:col-span-2" },
];

function QrDemo() {
  const cells = Array.from({ length: 49 }, (_, i) => (i * 7 + 3) % 5 !== 0);
  return (
    <div className="mt-6 flex items-end gap-5">
      <div className="grid w-[112px] shrink-0 grid-cols-7 gap-[3px] rounded-[14px] bg-white p-3">
        {cells.map((c, i) => <span key={i} className="aspect-square rounded-[1.5px]" style={{ background: c ? "var(--ink)" : "transparent" }} />)}
      </div>
      <div className="min-w-0 flex-1 rounded-[16px] bg-white/8 p-4">
        <p className="text-[11px] text-white/45">Table 6</p>
        <ul className="mt-2 space-y-1.5 text-[12.5px] text-white/85">
          <li className="flex justify-between"><span>2 × Flat white</span><span className="tabular-nums">£6.40</span></li>
          <li className="flex justify-between"><span>1 × Croissant</span><span className="tabular-nums">£3.00</span></li>
        </ul>
        <span className="mt-3 block rounded-full bg-orange py-2 text-center text-[12px] font-medium text-white">Pay £9.40</span>
      </div>
    </div>
  );
}

/** The same ten tools laid out as a bento, big where it matters. */
export function StandardC() {
  return (
    <section id="features" className="bg-canvas py-20 md:py-28 lg:py-36">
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

        <Reveal className="mt-14 lg:mt-16">
          <ul className="reveal-group stagger-fast grid gap-4 sm:grid-cols-2 lg:grid-cols-4 lg:[grid-auto-rows:minmax(190px,auto)]">
            {TILES.map((t) => {
              const dark = t.tone === "dark";
              const orange = t.tone === "orange";
              const photo = t.tone === "photo";
              return (
                <li
                  key={t.key}
                  className={`group relative flex flex-col overflow-hidden rounded-[24px] p-6 transition-all duration-500 ${t.span} ${
                    dark ? "bg-ink text-white" : orange ? "bg-orange text-white" : photo ? "text-white" : "border border-ink/10 bg-white text-ink hover:border-orange/40 lift"
                  }`}
                >
                  {photo && (
                    <>
                      <Image src={IMG.multiLocation} alt="" fill sizes="(min-width:1024px) 50vw, 100vw" className="object-cover transition-transform duration-[1.2s] group-hover:scale-[1.04]" />
                      <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/30 to-black/10" />
                    </>
                  )}
                  <span className={`relative grid h-10 w-10 place-items-center rounded-[13px] ${dark ? "bg-orange text-white" : orange ? "bg-white/20 text-white" : photo ? "bg-white/20 text-white backdrop-blur" : "bg-surface text-ink/60 transition-colors duration-500 group-hover:bg-orange group-hover:text-white"}`}>
                    {I[t.key]}
                  </span>
                  <div className="relative mt-auto pt-5 lg:pt-6">
                    <h3 className={`font-display font-semibold tracking-[-0.01em] ${dark ? "text-[24px]" : "text-[16px]"}`}>{t.title}</h3>
                    <p className={`mt-1.5 text-[13.5px] leading-relaxed ${dark || orange || photo ? "text-white/70" : "text-muted"}`}>{t.text}</p>
                  </div>
                  {dark && <QrDemo />}
                </li>
              );
            })}
          </ul>
        </Reveal>

        <Reveal className="mt-12" delay={120}>
          <p className="max-w-[720px] text-[13px] leading-relaxed text-muted">
            Included with ShopCube plans. Food &amp; Safety is a separate product and card fees are set by Stripe.
          </p>
        </Reveal>
      </div>
    </section>
  );
}
