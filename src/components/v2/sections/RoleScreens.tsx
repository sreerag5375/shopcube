"use client";

import { useEffect, useState } from "react";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { Reveal } from "@/components/ui/Reveal";
import { useTheme } from "@/components/theme/themeStore";
import { AdminScreen, KitchenScreen, TillScreen } from "./ProductScreens";

const SCREENS = [
  { Screen: AdminScreen, alt: "ShopCube admin dashboard with revenue, orders, customers and staff" },
  { Screen: KitchenScreen, alt: "ShopCube kitchen display with new, confirmed, preparing and ready orders" },
  { Screen: TillScreen, alt: "ShopCube POS till with menu categories and an open order" },
];

const S = { fill: "none", stroke: "currentColor", strokeWidth: 1.7, strokeLinecap: "round" as const, strokeLinejoin: "round" as const };

/** `screen` is the product screen that belongs to the role. */
const ROLES = [
  {
    name: "Business Owners",
    screen: 0,
    tone: "var(--tile-main, var(--app-main))",
    on: "var(--on-tile-main, #ffffff)",
    lead: "Total clarity across every site & channel.",
    text: "Monitor live sales, net profits, best-selling dishes, and staff activity from your phone or desktop without being tied to the till.",
    points: ["Multi-store revenue dashboard with location switching", "Instant menu edits live across website & POS in 1 click", "Automated daily sales summaries & payout tracking"],
    icon: <path d="M4 10v9.500h16V10M3 10l1.500-5.500h15L21 10a3 3 0 0 1-6 0 3 3 0 0 1-6 0 3 3 0 0 1-6 0ZM9.500 19.500v-5h5v5" />,
  },
  {
    name: "Kitchen & BOH",
    screen: 1,
    tone: "var(--tile-accent, var(--app-accent))",
    on: "var(--app-on-accent)",
    lead: "Zero lost tickets & automated station routing.",
    text: "Orders land cleanly on kitchen display screens or thermal printers, categorised by station (Grill, Fryer, Drinks, Assembly).",
    points: ["Colour-coded order timers for rush hour tracking", "80mm network & Bluetooth thermal receipt printing", "Bump screen order completions with sound alerts"],
    icon: <path d="M7 14.500a4 4 0 1 1 1.700-7.600 3.800 3.800 0 0 1 6.600 0A4 4 0 1 1 17 14.500v5H7v-5ZM7 17h10" />,
  },
  {
    name: "Front of House",
    screen: 2,
    tone: "var(--tile-dark, var(--ink))",
    on: "#ffffff",
    lead: "Fast table service that keeps up during a rush.",
    text: "Take dine-in orders, split bills, send items straight to the kitchen, and take contactless card payments on Sunmi or Android handhelds.",
    points: ["Visual table map with active bill status & timers", "One-tap item modifiers & custom kitchen notes", "Integrated table QR code ordering & payment"],
    icon: <path d="M9 11a3.500 3.500 0 1 0 0-7 3.500 3.500 0 0 0 0 7Zm-6 9a6 6 0 0 1 12 0M16 4.300a3.500 3.500 0 0 1 0 6.400M18 14.500a6 6 0 0 1 3 5.500" />,
  },
  {
    name: "Multi-Store Managers",
    screen: 0,
    tone: "var(--tile-main, var(--app-main))",
    on: "var(--on-tile-main, #ffffff)",
    lead: "Every site in one view, or one site at a time.",
    text: "Run each branch from a single login, with staff permissions set per site and reports for one location or all of them together.",
    points: ["One login for every branch", "Staff roles and permissions set per site", "Reports for one site or every site"],
    icon: <path d="M12 3 4.500 6v5.500c0 4.500 3 8 7.500 9.500 4.500-1.500 7.500-5 7.500-9.500V6L12 3Zm-3 9 2.200 2.200L15.500 10" />,
  },
];

const EASE = "duration-[1200ms] ease-[cubic-bezier(.2,.8,.2,1)] motion-reduce:transition-none";

/**
 * Who uses what. The product screens ride a wheel on the left: picking a role
 * turns the wheel until that role's screen is at the front.
 */
export function RoleScreens() {
  const theme = useTheme();
  // `turn` only ever grows, so the wheel always travels the same way round
  const [{ role, turn }, setState] = useState({ role: 0, turn: 0 });

  const go = (next: number) =>
    setState((s) => {
      const steps = (ROLES[next].screen - ROLES[s.role].screen + SCREENS.length) % SCREENS.length;
      return { role: next, turn: s.turn + steps };
    });

  useEffect(() => {
    const id = window.setInterval(() => {
      setState((s) => {
        const next = (s.role + 1) % ROLES.length;
        const steps = (ROLES[next].screen - ROLES[s.role].screen + SCREENS.length) % SCREENS.length;
        return { role: next, turn: s.turn + steps };
      });
    }, 5600);
    return () => window.clearInterval(id);
    // restarting on `role` gives a picked role its full time on screen
  }, [role]);

  const rot = -turn * 120;
  const front = ROLES[role].screen;

  return (
    <section id="roles" className={`relative overflow-clip py-28 lg:py-36 ${theme === "1" || theme === "2" ? "bg-white" : "bg-surface"}`}>
      <div className="container-x">
        <SectionHeading
          title={
            <>
              Built for everyone in your business.{" "}
              <span className="text-ink/45">Customised for every role.</span>
            </>
          }
        />

        <div className="mt-14 grid items-center gap-14 lg:mt-16 lg:grid-cols-[minmax(0,2.1fr)_minmax(0,1fr)] lg:gap-10">
          {/* the wheel is small next to the tablets, so they overlap like a stack: the front one
              rides at three o'clock, the other two wait behind it, above and below on the left with a small gap between them */}
          <Reveal>
            <div className="relative h-[106vw] lg:h-[770px]" style={{ containerType: "inline-size" }}>
              <div className={`absolute left-[24cqw] top-1/2 h-0 w-0 transition-transform ${EASE}`} style={{ transform: `rotate(${rot}deg)` }}>
                {SCREENS.map((s, i) => {
                  const on = i === front;
                  const angle = i * 120;
                  // the two behind step back: further left, and apart from each other
                  const below = (i - front + SCREENS.length) % SCREENS.length === 1;
                  const back = on ? "0cqw, 0cqw" : `-13cqw, ${below ? 2 : -2}cqw`;
                  return (
                    <div
                      key={s.alt}
                      className={`absolute left-0 top-0 w-[86cqw] transition-[transform,opacity] ${EASE}`}
                      style={{
                        transformOrigin: "0 0",
                        // out along the spoke, turned back upright, then centred on that point
                        transform: `rotate(${angle}deg) translateX(33cqw) rotate(${-angle - rot}deg) translate(${back}) scale(${on ? 1 : 0.88}) translate(-50%, -50%)`,
                        opacity: on ? 1 : 0.45,
                        zIndex: on ? 2 : 1,
                      }}
                    >
                      {/* tablet body */}
                      <div className="rounded-[26px] bg-(--app-bezel) p-[10px] shadow-[0_50px_90px_-40px_rgba(26,18,51,.6)]">
                        <div
                          className="relative overflow-hidden rounded-[17px]"
                          style={{ aspectRatio: "1800 / 1251", containerType: "inline-size" }}
                          {...(on ? { role: "img", "aria-label": s.alt } : { "aria-hidden": true })}
                        >
                          <s.Screen />
                        </div>
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>
          </Reveal>

          <Reveal delay={120}>
            <ul>
              {ROLES.map((r, i) => {
                const on = i === role;
                return (
                  <li key={r.name} className="border-b border-ink/10 last:border-b-0">
                    <button type="button" onClick={() => go(i)} aria-expanded={on} className="flex w-full items-center gap-4 py-5 text-left">
                      <span
                        className="relative grid h-[52px] w-[52px] shrink-0 place-items-center rounded-[15px] border transition-colors duration-500"
                        style={on ? { background: "#fff", color: r.on, borderColor: "transparent" } : { background: "#fff", color: "color-mix(in srgb, var(--ink) 40%, transparent)", borderColor: "color-mix(in srgb, var(--ink) 10%, transparent)" }}
                      >
                        {/* its own layer, so the gradient can fade in */}
                        <span className="absolute -inset-px rounded-[inherit] transition-opacity duration-500" style={{ background: r.tone, opacity: on ? 1 : 0 }} aria-hidden />
                        <svg viewBox="0 0 24 24" width="24" height="24" className="relative" {...S} aria-hidden>
                          {r.icon}
                        </svg>
                      </span>
                      <span className={`font-display text-[26px] font-semibold tracking-[-0.02em] transition-colors duration-500 lg:text-[25px] ${on ? "text-ink" : "text-ink/35"}`}>
                        {r.name}
                      </span>
                    </button>
                    <div className="grid transition-[grid-template-rows] duration-700 ease-[cubic-bezier(.2,.8,.2,1)] motion-reduce:transition-none" style={{ gridTemplateRows: on ? "1fr" : "0fr" }}>
                      <div className="overflow-hidden">
                        {/* a fixed height, so the page below never moves as the roles change */}
                        <div className="h-[330px] pb-6 pl-[68px] sm:h-[270px] lg:h-[344px]">
                          <p className="text-[17px] leading-snug text-ink">{r.lead}</p>
                          <p className="mt-2.5 text-[14.5px] leading-relaxed text-muted">{r.text}</p>
                          <ul className="mt-4 space-y-2">
                            {r.points.map((p) => (
                              <li key={p} className="flex gap-3 text-[14.5px] leading-snug text-ink/85">
                                <svg viewBox="0 0 24 24" width="18" height="18" className="mt-px shrink-0 text-orange" {...S} aria-hidden>
                                  <circle cx="12" cy="12" r="9" />
                                  <path d="m8.500 12.300 2.400 2.400 4.600-5" />
                                </svg>
                                {p}
                              </li>
                            ))}
                          </ul>
                        </div>
                      </div>
                    </div>
                  </li>
                );
              })}
            </ul>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
