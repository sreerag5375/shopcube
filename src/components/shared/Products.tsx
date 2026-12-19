"use client";

import Image from "next/image";
import Link from "next/link";
import { useEffect, useRef } from "react";
import { IMG } from "@/lib/images";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { Reveal } from "@/components/ui/Reveal";

/** `href` is the page that covers each one in full. */
const ITEMS: { tag: string; title: string; text: string; img: string; href: string; focus?: string; focusMobile?: string }[] = [
  {
    tag: "Order taking",
    title: "POS and Order Management",
    text: "Manage orders, tables and payments from one connected POS system. Keep your front-of-house operations organised and running smoothly.",
    img: IMG.productPos,
    href: "/products/pos",
    // keeps the printer and the whole screen in the crop
    focus: "15% 50%",
  },
  {
    tag: "Direct orders",
    title: "Your Own Ordering Website",
    text: "Give customers a direct way to browse your menu and place orders through your own branded ordering website.",
    img: IMG.productWebsite,
    href: "/products/website",
    // keeps the phone centred in the narrower mobile crop
    focus: "40% 50%",
  },
  {
    tag: "Kitchen",
    title: "Kitchen Display System",
    text: "Send orders straight to the kitchen, organised by station, so your team can track tickets and keep preparation moving.",
    img: IMG.productKds,
    href: "/hardware#kitchen-display",
    // keeps the whole kitchen screen in the crop
    focus: "90% 50%",
  },
  {
    tag: "Kitchen",
    title: "Kitchen Ticket Printing",
    text: "Prefer paper? Kitchen order tickets print straight to the right station on network, Bluetooth or built-in printers.",
    img: IMG.productPrinter,
    href: "/services#hardware-setup",
    // keeps the whole printer and ticket in the crop
    focus: "90% 50%",
  },
  {
    tag: "Table service",
    title: "QR table ordering",
    text: "Diners scan, browse the menu, order and pay from the table, so your team spends less time walking the floor.",
    img: IMG.productQr,
    href: "/products/website",
    // keeps both the QR code and the phone in the crop
    focus: "35% 50%",
  },
  {
    tag: "Self-service",
    title: "Self-service kiosk",
    text: "Let guests order themselves when it gets busy and keep the queue at the counter moving.",
    img: IMG.productKiosk,
    href: "/products/kiosk",
    // keeps the kiosk and its card reader in the crop
    focus: "55% 50%",
  },
  {
    tag: "Hardware",
    title: "Hardware and card terminals",
    text: "Runs on Sunmi POS terminals, Android tablets, iPads and Windows tills, with card machines supplied by ShopCube.",
    img: IMG.productHardware,
    href: "/hardware",
    // till and terminal together; the narrow mobile crop favours the terminal
    focus: "62% 50%",
    focusMobile: "77% 50%",
  },
];

/** The card's title, stretched over the whole card so anywhere on it opens the page. */
function CardLink({ href, children }: { href: string; children: React.ReactNode }) {
  return (
    <Link
      href={href}
      className="rounded-[inherit] outline-none after:absolute after:inset-0 after:z-[1] after:rounded-[28px] focus-visible:after:ring-2 focus-visible:after:ring-orange group-hover:underline group-hover:decoration-ink/25 group-hover:underline-offset-4"
    >
      {children}
    </Link>
  );
}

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
 * swipeable row. With `overlay` the copy moves onto a white fade at the foot of
 * each photo, and the photo takes the height the copy used to need.
 */
export function Products({ label = true, overlay = false }: { label?: boolean; overlay?: boolean }) {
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
              eyebrow={label ? "The products" : undefined}
              title={
                <>
                  Everything your team needs{" "}
                  <span className="text-ink/45">to keep service moving.</span>
                </>
              }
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

        {/* the row starts on the same left edge as the heading, then slides out to both screen edges */}
        <div className="mt-14 lg:mt-[clamp(40px,calc(14svh-61px),72px)]">
          <div
            ref={wrap}
            className="no-scrollbar snap-x snap-mandatory overflow-x-auto lg:overflow-hidden"
            style={{ scrollPaddingLeft: EDGE }}
          >
            <ul
              ref={strip}
              className="reveal-group flex w-max gap-5 pb-2 pl-[var(--edge)] pr-[var(--edge)] will-change-transform lg:pb-0"
              style={{ "--edge": EDGE } as React.CSSProperties}
            >
              {ITEMS.map((it, i) => (
                <li key={it.title} className="group relative w-[min(90vw,441px)] shrink-0 snap-start sm:w-[529px]">
                  <div className={`tile relative ${
                      overlay
                        ? "border border-ink/10 bg-white h-[540px] sm:h-[600px] lg:h-[clamp(392px,calc(44.9svh+76px),610px)]"
                        : "h-[449px] sm:h-[516px] lg:h-[clamp(291px,44.9svh,516px)]"
                    }`}>
                    {/* with the copy inside, the photo stops short of the foot so its subject stays clear */}
                    <div className={`absolute inset-x-0 top-0 ${overlay ? "bottom-[21%]" : "bottom-0"}`}>
                      <Image
                        src={it.img}
                        alt=""
                        fill
                        sizes="900px"
                        className="object-cover [object-position:var(--focus-mobile)] sm:[object-position:var(--focus)]"
                        style={
                          {
                            "--focus": it.focus ?? "50% 50%",
                            "--focus-mobile": it.focusMobile ?? it.focus ?? "50% 50%",
                          } as React.CSSProperties
                        }
                      />
                    </div>
                    <div
                      className={
                        overlay
                          ? "absolute inset-x-0 bottom-0 h-[48%] bg-gradient-to-t from-white from-48% via-white/80 via-70% to-transparent"
                          : "absolute inset-0 bg-gradient-to-t from-black/55 via-transparent to-transparent"
                      }
                    />
                    <span className="absolute left-5 top-5 rounded-full bg-white/92 px-3.5 py-1.5 text-[12px] font-medium text-ink backdrop-blur">
                      {it.tag}
                    </span>
                    {overlay ? (
                      <div className="absolute inset-x-0 bottom-0 p-6 sm:p-7">
                        <h3 className="font-display text-[23px] font-semibold tracking-[-0.02em] text-ink lg:text-[25px]">
                          <CardLink href={it.href}>{it.title}</CardLink>
                        </h3>
                        <p className="mt-2 max-w-[460px] text-[15px] leading-relaxed text-ink/75">{it.text}</p>
                      </div>
                    ) : (
                      <span className="font-display absolute bottom-5 right-5 text-[13px] font-semibold text-white/80">
                        0{i + 1}
                      </span>
                    )}
                  </div>
                  {!overlay && (
                    <>
                      <h3 className="font-display mt-6 lg:mt-5 text-[22px] font-semibold tracking-[-0.02em] text-ink">
                        <CardLink href={it.href}>{it.title}</CardLink>
                      </h3>
                      <p className="mt-2.5 max-w-[510px] text-[15px] leading-relaxed text-muted">{it.text}</p>
                    </>
                  )}
                </li>
              ))}
            </ul>
          </div>
        </div>

        <div className="container-x mt-[clamp(8px,calc(10svh-64px),24px)] hidden lg:block">
          <div className="h-[2px] w-full max-w-[300px] overflow-hidden rounded-full bg-ink/10">
            <div ref={bar} className="h-full origin-left bg-orange" style={{ transform: "scaleX(0.04)" }} />
          </div>
        </div>
      </div>
    </section>
  );
}
