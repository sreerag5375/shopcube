"use client";

import Image from "next/image";
import { useEffect, useRef } from "react";
import { IMG } from "@/lib/images";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { Reveal } from "@/components/ui/Reveal";

const ITEMS = [
  {
    tag: "Order taking",
    title: "POS and order management",
    text: "Dine-in, takeaway, delivery and pre-orders from one screen, with table management and bill splitting when you need them.",
    img: IMG.posTerminal,
  },
  {
    tag: "Direct orders",
    title: "Your own ordering website",
    text: "Customers order from you rather than an aggregator, on your own domain, and the order lands on the same till.",
    img: IMG.onlineCheckout,
  },
  {
    tag: "Kitchen",
    title: "Kitchen Display System",
    text: "Tickets appear on screen the second they are placed, grouped by station, with cooking status everyone can see.",
    img: IMG.kitchenDisplay,
  },
  {
    tag: "Kitchen",
    title: "Kitchen ticket printing",
    text: "Prefer paper? Kitchen order tickets print straight to the right station on network, Bluetooth or built-in printers.",
    img: IMG.handheld,
  },
  {
    tag: "Table service",
    title: "QR table ordering",
    text: "Diners scan, browse the menu, order and pay from the table, so your team spends less time walking the floor.",
    img: IMG.tablet,
  },
  {
    tag: "Self-service",
    title: "Self-service kiosk",
    text: "Let guests order themselves when it gets busy and keep the queue at the counter moving.",
    img: IMG.kiosk,
  },
  {
    tag: "Hardware",
    title: "Hardware and card terminals",
    text: "Runs on Sunmi POS terminals, Android tablets, iPads and Windows tills, with card machines supplied by ShopCube.",
    img: IMG.cardTerminal,
  },
];

const EDGE = "max(24px, calc((100vw - 1200px) / 2 + 40px))";

function Arrow({ dir }: { dir: "l" | "r" }) {
  return (
    <svg width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.9" strokeLinecap="round" strokeLinejoin="round" aria-hidden>
      {dir === "r" ? <path d="M5 12h14M13 6l6 6-6 6" /> : <path d="M19 12H5M11 6l-6 6 6 6" />}
    </svg>
  );
}

/**
 * The strip of what the team touches during service. On desktop the section
 * pins and scrolling down walks the cards sideways; on touch it is a plain
 * swipeable row.
 */
export function Products() {
  const track = useRef<HTMLElement>(null);
  const wrap = useRef<HTMLDivElement>(null);
  const strip = useRef<HTMLUListElement>(null);
  const bar = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const t = track.current;
    const w = wrap.current;
    const s = strip.current;
    if (!t || !w || !s) return;

    const wide = window.matchMedia("(min-width: 1024px)");
    const still = window.matchMedia("(prefers-reduced-motion: reduce)");
    let raf = 0;

    const travel = () => Math.max(0, s.scrollWidth - w.clientWidth);

    const draw = () => {
      if (!wide.matches || still.matches) return;
      const span = t.offsetHeight - window.innerHeight;
      const p = span > 0 ? Math.min(1, Math.max(0, -t.getBoundingClientRect().top / span)) : 0;
      s.style.transform = `translate3d(${-(p * travel())}px, 0, 0)`;
      if (bar.current) bar.current.style.transform = `scaleX(${Math.max(0.04, p)})`;
    };

    const layout = () => {
      if (!wide.matches || still.matches) {
        t.style.height = "";
        s.style.transform = "";
        return;
      }
      // tall enough that the whole strip has passed by the time the pin releases
      t.style.height = `${window.innerHeight + travel()}px`;
      draw();
    };

    const onScroll = () => {
      cancelAnimationFrame(raf);
      raf = requestAnimationFrame(draw);
    };

    layout();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", layout);
    wide.addEventListener("change", layout);
    still.addEventListener("change", layout);
    return () => {
      cancelAnimationFrame(raf);
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", layout);
      wide.removeEventListener("change", layout);
      still.removeEventListener("change", layout);
    };
  }, []);

  const nudge = (dir: 1 | -1) => {
    const w = wrap.current;
    const s = strip.current;
    if (!w || !s) return;
    const card = s.firstElementChild as HTMLElement | null;
    w.scrollBy({ left: (card ? card.offsetWidth + 20 : 400) * dir, behavior: "smooth" });
  };

  return (
    <section id="products" ref={track} className="relative">
      <div className="py-20 md:py-28 lg:sticky lg:top-0 lg:flex lg:h-[100svh] lg:flex-col lg:justify-center-safe lg:overflow-hidden lg:py-0 lg:pt-[88px]">
        <div className="container-x">
          <div className="flex flex-col gap-8 lg:flex-row lg:items-end lg:justify-between">
            <SectionHeading
              eyebrow="The products"
              title={
                <>
                  Everything your team needs{" "}
                  <span className="text-ink/45">to keep service moving.</span>
                </>
              }
              lede="The same order, handled by whichever part of your setup should handle it — till, website, table, kitchen or kiosk."
            />
            <Reveal className="flex shrink-0 gap-3 lg:hidden" delay={120}>
              <button type="button" onClick={() => nudge(-1)} aria-label="Previous products" className="grid h-12 w-12 place-items-center rounded-full border border-ink/15 text-ink transition-colors hover:border-orange hover:text-orange">
                <Arrow dir="l" />
              </button>
              <button type="button" onClick={() => nudge(1)} aria-label="More products" className="grid h-12 w-12 place-items-center rounded-full border border-ink/15 text-ink transition-colors hover:border-orange hover:text-orange">
                <Arrow dir="r" />
              </button>
            </Reveal>
          </div>
        </div>

        {/* on desktop the strip is clipped at the container, so cards keep the
            same left edge as the heading; on touch it runs to the screen edge */}
        <div className="mt-12 lg:mx-auto lg:mt-[clamp(24px,4.5svh,56px)] lg:w-full lg:max-w-[1200px] lg:px-10">
          <div
            ref={wrap}
            className="no-scrollbar snap-x snap-mandatory overflow-x-auto lg:overflow-hidden"
            style={{ scrollPaddingLeft: EDGE }}
          >
            <ul
              ref={strip}
              className="reveal-group flex w-max gap-5 pb-2 pl-[var(--edge)] lg:pb-0 pr-[var(--edge)] will-change-transform lg:pl-0 lg:pr-0"
              style={{ "--edge": EDGE } as React.CSSProperties}
            >
              {ITEMS.map((it, i) => (
                <li key={it.title} className="w-[362px] shrink-0 snap-start sm:w-[425px]">
                  <div className="tile relative h-[300px] sm:h-[338px] lg:h-[clamp(200px,30svh,338px)]">
                    <Image src={it.img} alt="" fill sizes="425px" className="object-cover" />
                    <div className="absolute inset-0 bg-gradient-to-t from-black/55 via-transparent to-transparent" />
                    <span className="absolute left-5 top-5 rounded-full bg-white/92 px-3.5 py-1.5 text-[12px] font-medium text-ink backdrop-blur">
                      {it.tag}
                    </span>
                    <span className="font-display absolute bottom-5 right-5 text-[13px] font-semibold text-white/80">
                      0{i + 1}
                    </span>
                  </div>
                  <h3 className="font-display mt-6 lg:mt-5 text-[22px] font-semibold tracking-[-0.02em] text-ink">{it.title}</h3>
                  <p className="mt-2.5 max-w-[400px] text-[15px] leading-relaxed text-muted">{it.text}</p>
                </li>
              ))}
            </ul>
          </div>
        </div>

        <div className="container-x mt-6 hidden lg:block">
          <div className="h-[2px] w-full max-w-[300px] overflow-hidden rounded-full bg-ink/10">
            <div ref={bar} className="h-full origin-left bg-orange" style={{ transform: "scaleX(0.04)" }} />
          </div>
        </div>
      </div>
    </section>
  );
}
