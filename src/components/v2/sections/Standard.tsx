"use client";

import { useEffect, useRef } from "react";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { FeatureCard, type Tone } from "./FeatureCard";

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
      <rect x="3" y="3" width="7" height="7" rx="1.5" />
      <rect x="14" y="3" width="7" height="7" rx="1.5" />
      <rect x="3" y="14" width="7" height="7" rx="1.5" />
      <path d="M14 14h3v3M21 21h-4M21 17v4" />
    </svg>
  ),
  table: (
    <svg viewBox="0 0 24 24" width="20" height="20" {...S} aria-hidden>
      <rect x="3" y="4.5" width="18" height="15" rx="2.5" />
      <path d="M3 9.5h18M8.5 9.5v10" />
    </svg>
  ),
  zone: (
    <svg viewBox="0 0 24 24" width="20" height="20" {...S} aria-hidden>
      <path d="M12 21s7-6.1 7-11a7 7 0 1 0-14 0c0 4.9 7 11 7 11Z" />
      <circle cx="12" cy="10" r="2.6" />
    </svg>
  ),
  card: (
    <svg viewBox="0 0 24 24" width="20" height="20" {...S} aria-hidden>
      <rect x="2.5" y="5" width="19" height="14" rx="2.5" />
      <path d="M2.5 9.5h19M6 15h4" />
    </svg>
  ),
  gift: (
    <svg viewBox="0 0 24 24" width="20" height="20" {...S} aria-hidden>
      <rect x="3" y="8" width="18" height="12.5" rx="2" />
      <path d="M3 12.5h18M12 8v12.5" />
      <path d="M12 8c-3.5 0-4.5-1-4.5-2.4A2.1 2.1 0 0 1 12 5.6a2.1 2.1 0 0 1 4.5 0C16.5 7 15.5 8 12 8Z" />
    </svg>
  ),
  receipt: (
    <svg viewBox="0 0 24 24" width="20" height="20" {...S} aria-hidden>
      <path d="M5 3.5h14v17l-2.3-1.6-2.4 1.6-2.3-1.6L9.7 20.5 7.3 18.9 5 20.5Z" />
      <path d="M8.5 8h7M8.5 11.5h5" />
    </svg>
  ),
  route: (
    <svg viewBox="0 0 24 24" width="20" height="20" {...S} aria-hidden>
      <circle cx="5.5" cy="6" r="2.5" />
      <circle cx="18.5" cy="6" r="2.5" />
      <circle cx="12" cy="18.5" r="2.5" />
      <path d="M5.5 8.5v2a2 2 0 0 0 2 2h9a2 2 0 0 0 2-2v-2" />
      <path d="M12 12.5v3.5" />
    </svg>
  ),
  offline: (
    <svg viewBox="0 0 24 24" width="20" height="20" {...S} aria-hidden>
      <path d="M12 19.5h.01" />
      <path d="M8.3 15.8a5.2 5.2 0 0 1 7.4 0" />
      <path d="M4.8 12.3a10.2 10.2 0 0 1 14.4 0" />
      <path d="M3 3l18 18" />
    </svg>
  ),
  stores: (
    <svg viewBox="0 0 24 24" width="20" height="20" {...S} aria-hidden>
      <path d="M4 9.5V20h16V9.5" />
      <path d="M2.8 9.5 4.6 4h14.8l1.8 5.5a3.1 3.1 0 0 1-5.8 1 3.1 3.1 0 0 1-5.6 0 3.1 3.1 0 0 1-5.8-1Z" />
      <path d="M10 20v-5.5h4V20" />
    </svg>
  ),
  domain: (
    <svg viewBox="0 0 24 24" width="20" height="20" {...S} aria-hidden>
      <circle cx="12" cy="12" r="9" />
      <path d="M3 12h18" />
      <path d="M12 3a14 14 0 0 1 0 18 14 14 0 0 1 0-18Z" />
    </svg>
  ),
};

const GROUPS = [
  {
    group: "Ordering and service",
    items: [
      {
        icon: I.qr,
        title: "QR table ordering",
        text: "Diners scan, order and pay without waiting to be served.",
      },
      {
        icon: I.table,
        title: "Table reservations",
        text: "Live table status, booking approvals and deposit handling.",
      },
      {
        icon: I.zone,
        title: "Delivery zones",
        text: "Postcode-based rules with your own fee for each area.",
      },
    ],
  },
  {
    group: "Payments and checkout",
    items: [
      {
        icon: I.card,
        title: "Stripe payments",
        text: "Card payments online and on your POS terminals from day one.",
      },
      {
        icon: I.gift,
        title: "Gift cards",
        text: "Sold, redeemed and tracked across the website and the till.",
      },
      {
        icon: I.receipt,
        title: "Receipt printing",
        text: "Network, Bluetooth or built-in printers, with your own logo.",
      },
    ],
  },
  {
    group: "Kitchen operations",
    items: [
      {
        icon: I.route,
        title: "Kitchen ticket routing",
        text: "Every order reaches the right station, so your team keeps service moving.",
      },
      {
        icon: I.offline,
        title: "Offline-ready till",
        text: "Keeps taking orders through a rush or an internet outage.",
      },
    ],
  },
  {
    group: "Business management",
    items: [
      {
        icon: I.stores,
        title: "Multi-store and staff roles",
        text: "One login for every branch, with permissions set per site.",
      },
      {
        icon: I.domain,
        title: "Custom ordering domain",
        text: "Your ordering site on your own address, such as orders.yourbusiness.com.",
      },
    ],
  },
];

const ALL = GROUPS.flatMap((g) => g.items);
/** Card colours for the fan, in order. */
const TONES: Tone[] = [
  { bg: "#7b22ff", dark: true },
  { bg: "#ffffff", dark: false, border: true },
  { bg: "#ff8a0a", dark: false },
  { bg: "var(--ink)", dark: true },
  { bg: "#ffe7cb", dark: false },
];

/**
 * The features as one row of cards on an arc: the middle card stands upright
 * and highest, its neighbours lean away and sit lower. The section pins,
 * scrolling down slides the row along the arc, and once the last card has arrived
 * the page carries on down.
 */
export function Standard() {
  const track = useRef<HTMLElement>(null);
  const wrap = useRef<HTMLDivElement>(null);
  const strip = useRef<HTMLUListElement>(null);

  useEffect(() => {
    const t = track.current;
    const w = wrap.current;
    const s = strip.current;
    if (!t || !w || !s) return;
    const still = window.matchMedia("(prefers-reduced-motion: reduce)");
    const cards = Array.from(s.children) as HTMLElement[];
    let raf = 0;

    /** Centre of card i, measured along the row. */
    const centre = (i: number) => cards[i].offsetLeft - s.offsetLeft + cards[i].offsetWidth / 2;
    const step = () => (cards.length > 1 ? centre(1) - centre(0) : 0);

    /**
     * The row rests with a card exactly in the middle of the screen. It starts
     * on the second card if the first still fits beside it (near enough), and ends
     * on the matching card from the other end.
     */
    const range = () => {
      const half = w.clientWidth / 2;
      const side = Math.max(0, Math.min(1, Math.floor((half - cards[0].offsetWidth / 2 - 16) / step() + 0.2)));
      return { from: centre(side) - half, to: centre(cards.length - 1 - side) - half };
    };

    const draw = () => {
      if (still.matches) return;
      const { from, to } = range();
      const span = t.offsetHeight - window.innerHeight;
      const p = span > 0 ? Math.min(1, Math.max(0, -t.getBoundingClientRect().top / span)) : 0;
      const x = from + p * (to - from);
      s.style.transform = `translate3d(${-x}px, 0, 0)`;
      // each card tilts and drops by how far it sits from the middle: the arc
      const half = w.clientWidth / 2;
      cards.forEach((c, i) => {
        const k = (centre(i) - x - half) / step();
        c.style.setProperty("--k", String(Math.max(-3, Math.min(3, k))));
      });
    };

    const layout = () => {
      if (still.matches) {
        t.style.height = "";
        s.style.transform = "";
        cards.forEach((c) => c.style.setProperty("--k", "0"));
        return;
      }
      // tall enough that the whole row has passed by the time the pin releases
      const { from, to } = range();
      t.style.height = `${window.innerHeight + Math.max(0, to - from)}px`;
      draw();
    };

    const onScroll = () => {
      cancelAnimationFrame(raf);
      raf = requestAnimationFrame(draw);
    };

    layout();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", layout);
    still.addEventListener("change", layout);
    return () => {
      cancelAnimationFrame(raf);
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", layout);
      still.removeEventListener("change", layout);
    };
  }, []);

  return (
    <section id="features" ref={track} className="relative bg-white">
      <div className="sticky top-0 flex h-[100svh] flex-col justify-center overflow-hidden pt-[72px] motion-reduce:static motion-reduce:h-auto motion-reduce:py-28">
        <div className="container-x">
          <SectionHeading
            align="center"
            className="mx-auto"
            title={
              <>
                Everything you need. <span className="text-ink/45">No hidden add-on fees.</span>
              </>
            }
          />
        </div>

        <div className="mt-[clamp(20px,5svh,56px)]">
          {/* the row overflows on purpose: cards slide in from, and out past, the screen edges */}
          <div ref={wrap} className="motion-reduce:overflow-x-auto">
            <ul ref={strip} className="flex w-max gap-9 pb-[clamp(72px,12svh,104px)] pt-[clamp(24px,4svh,40px)] will-change-transform">
              {ALL.map((it, i) => (
                <FeatureCard key={it.title} item={it} tone={TONES[i % 5]} index={i} />
              ))}
            </ul>
          </div>
        </div>
      </div>
    </section>
  );
}
