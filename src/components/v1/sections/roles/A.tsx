"use client";

import Image from "next/image";
import { IMG } from "@/lib/images";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { Reveal } from "@/components/ui/Reveal";
import { useCycle } from "../useCycle";

/* ---------- role-specific screens ---------- */

function OwnerScreen() {
  const sites = [
    { name: "High Street", pct: 86 },
    { name: "Riverside", pct: 62 },
    { name: "Market Row", pct: 41 },
  ];
  return (
    <div className="w-full max-w-[290px] rounded-[22px] bg-[#141414] p-5">
      <p className="text-[11px] text-white/40">All sites · today</p>
      <p className="font-display mt-1 text-[34px] font-semibold leading-none text-white">£4,820</p>
      <p className="mt-1.5 text-[11.5px] text-white/40">214 orders</p>
      <ul className="mt-5 space-y-3.5">
        {sites.map((s) => (
          <li key={s.name}>
            <div className="flex items-center justify-between text-[11.5px]">
              <span className="text-white/70">{s.name}</span>
              <span className="text-white/45">{s.pct}%</span>
            </div>
            <span className="mt-1.5 block h-[5px] overflow-hidden rounded-full bg-white/10">
              <span className="grow-x block h-full rounded-full bg-orange" style={{ width: `${s.pct}%` }} />
            </span>
          </li>
        ))}
      </ul>
    </div>
  );
}

function KitchenScreen() {
  const tickets = [
    { id: "#1184", where: "Table 6", items: ["2 × Burger", "1 × Fries"], time: "4:12", hot: true },
    { id: "#1185", where: "Takeaway", items: ["1 × Katsu curry"], time: "1:48", hot: false },
    { id: "#1186", where: "Table 2", items: ["3 × Flat white"], time: "0:22", hot: false },
  ];
  return (
    <div className="grid w-full max-w-[400px] gap-3 sm:grid-cols-3">
      {tickets.map((t) => (
        <div key={t.id} className="rounded-[16px] bg-[#141414] p-3.5" style={{ borderTop: `3px solid ${t.hot ? "#ff4000" : "rgba(255,255,255,.18)"}` }}>
          <div className="flex items-baseline justify-between">
            <span className="font-display text-[13px] font-semibold text-white">{t.id}</span>
            <span className="font-display text-[12px]" style={{ color: t.hot ? "#ff4000" : "rgba(255,255,255,.45)" }}>{t.time}</span>
          </div>
          <p className="mt-0.5 text-[10.5px] text-white/40">{t.where}</p>
          <ul className="mt-3 space-y-1.5">
            {t.items.map((it) => (
              <li key={it} className="text-[11.5px] leading-snug text-white/75">{it}</li>
            ))}
          </ul>
        </div>
      ))}
    </div>
  );
}

function FohScreen() {
  const tables = [
    { n: "1", s: "Free" },
    { n: "2", s: "Ordering" },
    { n: "3", s: "Served" },
    { n: "4", s: "Free" },
    { n: "5", s: "Bill" },
    { n: "6", s: "Served" },
  ];
  const tone: Record<string, string> = {
    Free: "rgba(255,255,255,.08)",
    Ordering: "rgba(255,64,0,.9)",
    Served: "rgba(255,255,255,.16)",
    Bill: "rgba(255,255,255,.3)",
  };
  return (
    <div className="w-full max-w-[320px]">
      <div className="grid grid-cols-3 gap-2.5">
        {tables.map((t) => (
          <div key={t.n} className="rounded-[14px] p-3 text-center" style={{ background: tone[t.s] }}>
            <p className="font-display text-[15px] font-semibold text-white">{t.n}</p>
            <p className="mt-0.5 text-[10px] text-white/70">{t.s}</p>
          </div>
        ))}
      </div>
      <div className="mt-3 rounded-[16px] bg-[#141414] p-4">
        <div className="flex items-center justify-between">
          <span className="text-[11px] text-white/45">Table 2 · dine-in</span>
          <span className="font-display text-[13px] font-semibold text-white">£38.40</span>
        </div>
        <div className="mt-3 flex gap-2">
          {["Dine-in", "Takeaway", "Delivery"].map((c, i) => (
            <span key={c} className="rounded-full px-2.5 py-1 text-[10.5px]" style={{ background: i === 0 ? "var(--orange)" : "rgba(255,255,255,.08)", color: i === 0 ? "#fff" : "rgba(255,255,255,.55)" }}>
              {c}
            </span>
          ))}
        </div>
      </div>
    </div>
  );
}

function MultiScreen() {
  const sites = [
    { name: "High Street", role: "Site manager", menu: "In sync" },
    { name: "Riverside", role: "Till only", menu: "In sync" },
    { name: "Market Row", role: "Site manager", menu: "In sync" },
  ];
  return (
    <div className="w-full max-w-[320px] rounded-[20px] bg-[#141414] p-5">
      <p className="text-[11px] text-white/40">Locations · staff access</p>
      <ul className="mt-4 space-y-3">
        {sites.map((s) => (
          <li key={s.name} className="flex items-center justify-between rounded-[13px] border border-white/8 px-3.5 py-3">
            <span>
              <span className="block font-display text-[13px] font-semibold text-white">{s.name}</span>
              <span className="mt-0.5 block text-[10.5px] text-white/40">{s.role}</span>
            </span>
            <span className="flex items-center gap-1.5 text-[10.5px] text-orange">
              <span className="h-1.5 w-1.5 rounded-full bg-orange" />
              {s.menu}
            </span>
          </li>
        ))}
      </ul>
      <p className="mt-4 border-t border-white/8 pt-3.5 text-[11px] leading-relaxed text-white/45">
        One menu edit reaches every site and the ordering website.
      </p>
    </div>
  );
}

/* ---------- roles ---------- */

const ROLES = [
  {
    key: "owner",
    name: "Business owners",
    line: "See how trade is going without standing behind the till.",
    bullets: ["Monitor business performance", "Review sales and revenue", "Manage locations", "Understand how each site is doing"],
    photo: IMG.ownerLaptop,
    caption: "Owner · off site",
    screen: <OwnerScreen />,
  },
  {
    key: "kitchen",
    name: "Kitchen & back of house",
    line: "Every order reaches the right station, so the pass keeps moving.",
    bullets: ["Receive kitchen tickets", "Organise incoming orders", "Complete food safety checks", "Keep preparation moving"],
    photo: IMG.kitchenDisplay,
    caption: "Kitchen · service",
    screen: <KitchenScreen />,
  },
  {
    key: "foh",
    name: "Front of house",
    line: "Take the order, look after the table, take the payment.",
    bullets: ["Take orders at table or counter", "Manage tables and service", "Process payments", "Handle dine-in, takeaway and delivery"],
    photo: IMG.posTerminal,
    caption: "Front of house",
    screen: <FohScreen />,
  },
  {
    key: "multi",
    name: "Multi-store managers",
    line: "Run several sites the same way, from one login.",
    bullets: ["Monitor multiple locations", "Manage staff permissions", "Keep menus and operations consistent", "Compare performance across sites"],
    photo: IMG.multiLocation,
    caption: "Multi-site",
    screen: <MultiScreen />,
  },
];

/** A role selector where each role gets its own real workflow, not the same dashboard. */
export function Roles() {
  const [active, setActive] = useCycle(ROLES.length, 4200);
  const r = ROLES[active];

  return (
    <section id="roles" className="bg-surface py-20 md:py-28 lg:py-36">
      <div className="container-x">
        <SectionHeading
          eyebrow="Built for every role"
          title={
            <>
              One platform. Every role.{" "}
              <span className="text-ink/45">One connected team.</span>
            </>
          }
          lede="The chef, the person on the floor, the owner and the area manager all need something different from the same order."
        />

        <div className="mt-14 grid gap-12 lg:mt-16 lg:grid-cols-[0.85fr_1.15fr] lg:gap-16">
          <Reveal>
            <ul className="reveal-group space-y-2.5">
              {ROLES.map((role, i) => {
                const on = i === active;
                return (
                  <li key={role.key}>
                    <button
                      type="button"
                      onClick={() => setActive(i)}
                      className={`w-full rounded-[20px] px-6 py-5 text-left transition-colors duration-500 ${on ? "bg-ink text-white" : "bg-white text-ink hover:bg-white"}`}
                    >
                      <span className="flex items-center justify-between gap-4">
                        <span className="font-display text-[18px] font-semibold tracking-[-0.02em] lg:text-[20px]">{role.name}</span>
                        <span className="font-display text-[12px] font-semibold" style={{ color: on ? "var(--orange)" : "rgba(28,28,28,.3)" }}>
                          0{i + 1}
                        </span>
                      </span>
                      <span
                        className="grid transition-[grid-template-rows] duration-500"
                        style={{ gridTemplateRows: on ? "1fr" : "0fr" }}
                      >
                        <span className="overflow-hidden">
                          <span className="mt-3 block text-[14.5px] leading-relaxed text-white/60">{role.line}</span>
                          <span className="mt-4 flex flex-wrap gap-2">
                            {role.bullets.map((b) => (
                              <span key={b} className="rounded-full bg-white/10 px-3 py-1.5 text-[12px] text-white/75">
                                {b}
                              </span>
                            ))}
                          </span>
                        </span>
                      </span>
                    </button>
                  </li>
                );
              })}
            </ul>
          </Reveal>

          <Reveal delay={120}>
            <div className="relative overflow-hidden rounded-[30px] bg-ink">
              <Image src={r.photo} alt="" fill sizes="(min-width:1024px) 55vw, 100vw" className="object-cover opacity-[0.22]" />
              <div className="absolute inset-0 bg-gradient-to-br from-ink/80 via-ink/60 to-ink/95" />
              <div key={r.key} className="stage-swap relative grid min-h-[460px] place-items-center p-8 lg:min-h-[540px]">
                {r.screen}
              </div>
              <div className="absolute inset-x-7 bottom-7 flex items-center gap-3">
                <span className="relative h-9 w-9 shrink-0 overflow-hidden rounded-full">
                  <Image src={r.photo} alt="" fill sizes="36px" className="object-cover" />
                </span>
                <span className="text-[12.5px] text-white/65">{r.caption}</span>
              </div>
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
