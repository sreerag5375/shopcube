"use client";

import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useId, useRef, useState } from "react";
import { NAV } from "@/lib/site";

export function Logo({ className = "" }: { className?: string }) {
  return (
    <span className={`inline-flex items-center ${className}`}>
      <Image
        src="/images/shopcube-logo.png"
        alt="ShopCube"
        width={1100}
        height={250}
        priority
        className="h-[34px] w-auto"
      />
    </span>
  );
}

function Chevron({ open }: { open: boolean }) {
  return (
    <svg
      width="12"
      height="12"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2.4"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden
      className="transition-transform duration-300"
      style={{ transform: open ? "rotate(180deg)" : "none" }}
    >
      <path d="m6 9 6 6 6-6" />
    </svg>
  );
}

/** Whether a nav item belongs to the page being shown, so it can be marked current. */
function isCurrent(path: string, href: string, match: string[] = []) {
  const base = href.split("#")[0];
  if (!base || base === "/") return false;
  return [base, ...match].some((b) => path === b || path.startsWith(`${b}/`));
}

type Item = (typeof NAV)[number];

/** The highlighted card on a dropdown's right: a title, a line, an arrow, and a soft wash of the brand colours. */
function Feature({ feature, onPick }: { feature: NonNullable<Item["feature"]>; onPick: () => void }) {
  return (
    <Link
      href={feature.href}
      onClick={onPick}
      className="group relative hidden min-h-[230px] w-[248px] shrink-0 flex-col overflow-hidden rounded-[18px] bg-surface-warm p-5 xl:flex"
    >
      {/* the wash: orange from the bottom right, violet from the bottom left, and a pale ring between them */}
      <span
        aria-hidden
        className="absolute inset-0"
        style={{
          background:
            "radial-gradient(110% 80% at 108% 112%, rgba(255,138,10,.5), transparent 58%), radial-gradient(90% 70% at -10% 118%, rgba(123,34,255,.28), transparent 60%)",
        }}
      />
      <span
        aria-hidden
        className="absolute -bottom-28 -right-20 h-64 w-64 rounded-full border-[30px] border-white/70 blur-md transition-transform duration-700 group-hover:scale-105"
      />
      <span className="font-display relative text-[16px] font-medium leading-snug tracking-[-0.01em] text-ink">{feature.title}</span>
      <span className="relative mt-1.5 text-[13px] leading-snug text-muted">{feature.text}</span>
      <span className="relative mt-auto grid h-8 w-8 place-items-center rounded-[10px] bg-ink text-white transition-transform duration-300 group-hover:translate-x-1">
        <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden>
          <path d="M5 12h14M13 6l6 6-6 6" />
        </svg>
      </span>
    </Link>
  );
}

/** A dropdown's panel: one or two columns of links under its trigger, then the highlighted card from xl up. */
function Panel({ item, id, onPick }: { item: Item; id: string; onPick: () => void }) {
  const groups = item.groups ?? [];
  const wide = groups.length > 1;
  const feature = item.feature;
  // the wide menu sits under the first nav item, so it hangs from a fixed offset; centring would push it off the left edge
  const place = wide
    ? `left-0 w-[720px] -translate-x-[120px] ${feature ? "xl:w-[980px] xl:-translate-x-[200px]" : ""}`
    : `left-1/2 -translate-x-1/2 ${feature ? "w-[380px] xl:w-[640px]" : "w-[380px]"}`;
  return (
    <div id={id} className={`absolute top-full z-10 pt-3 ${place}`}>
      <div className="flex gap-2 rounded-[24px] border border-ink/8 bg-white p-3 shadow-[0_30px_70px_-30px_rgba(20,14,40,.45)]">
        <div className={`grid min-w-0 flex-1 gap-2 ${wide ? "grid-cols-[0.8fr_1.2fr]" : ""}`}>
          {groups.map((g) => (
            <div key={g.title} className={`rounded-[18px] p-3 ${wide && g.title === "Products" ? "bg-surface" : ""}`}>
              <p className="px-2 pb-2 text-[12.5px] font-medium text-muted">{g.title}</p>
              <ul className={g.title === "Products" ? "grid grid-cols-2 gap-x-2" : ""}>
                {g.links.map((l) => (
                  <li key={l.href}>
                    <Link
                      href={l.href}
                      onClick={onPick}
                      className="group block rounded-[12px] px-2 py-2 text-[14px] font-medium text-ink transition-colors hover:bg-ink/5 focus-visible:bg-ink/5"
                    >
                      {l.label}
                      {l.text && g.title !== "Products" && <span className="mt-0.5 block text-[12.5px] font-normal leading-snug text-muted">{l.text}</span>}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
        {feature && <Feature feature={feature} onPick={onPick} />}
      </div>
    </div>
  );
}

function DesktopLinks({ dark, path }: { dark: boolean; path: string }) {
  // a menu remembers the page it was opened on, so moving to another page closes it
  const [menu, setMenu] = useState<{ label: string; path: string } | null>(null);
  const open = menu?.path === path ? menu.label : null;
  const root = useRef<HTMLUListElement>(null);
  const closeTimer = useRef(0);
  const uid = useId();

  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key !== "Escape") return;
      setMenu(null);
      root.current?.querySelector<HTMLButtonElement>(`[data-menu="${open}"]`)?.focus();
    };
    const onDown = (e: PointerEvent) => {
      if (!root.current?.contains(e.target as Node)) setMenu(null);
    };
    document.addEventListener("keydown", onKey);
    document.addEventListener("pointerdown", onDown);
    return () => {
      document.removeEventListener("keydown", onKey);
      document.removeEventListener("pointerdown", onDown);
    };
  }, [open]);

  const show = (label: string) => {
    window.clearTimeout(closeTimer.current);
    setMenu({ label, path });
  };
  const hide = () => {
    closeTimer.current = window.setTimeout(() => setMenu(null), 140);
  };
  const tone = (on: boolean) =>
    `${dark ? (on ? "text-white" : "text-white/85") : on ? "text-ink" : "text-ink/75"} hover:text-orange`;

  return (
    <ul ref={root} className="hidden items-center gap-6 lg:flex xl:gap-8">
      {NAV.map((item) => {
        const current = isCurrent(path, item.href, item.match);
        if (!item.groups) {
          return (
            <li key={item.label}>
              <Link
                href={item.href}
                aria-current={current ? "page" : undefined}
                className={`text-[14px] font-medium transition-colors duration-300 ${tone(current)}`}
              >
                {item.label}
              </Link>
            </li>
          );
        }
        const on = open === item.label;
        const panel = `${uid}-${item.label}`;
        return (
          <li
            key={item.label}
            className="relative"
            onPointerEnter={(e) => e.pointerType === "mouse" && show(item.label)}
            onPointerLeave={(e) => e.pointerType === "mouse" && hide()}
          >
            <button
              type="button"
              data-menu={item.label}
              aria-expanded={on}
              aria-controls={panel}
              onClick={() => (on ? setMenu(null) : show(item.label))}
              className={`flex items-center gap-1.5 text-[14px] font-medium transition-colors duration-300 ${tone(current || on)}`}
            >
              {item.label}
              <Chevron open={on} />
            </button>
            {on && <Panel item={item} id={panel} onPick={() => setMenu(null)} />}
          </li>
        );
      })}
    </ul>
  );
}

/** The phone and small-tablet menu: plain links, with the two dropdowns as expandable lists. */
function MobileMenu({ open, onClose }: { open: boolean; onClose: () => void }) {
  const [section, setSection] = useState<string | null>(null);
  return (
    <div
      className={`overflow-y-auto transition-[max-height] duration-500 lg:hidden ${open ? "max-h-[calc(100dvh-72px)]" : "max-h-0"}`}
      aria-hidden={!open}
      inert={!open}
    >
      <ul className="container-x flex flex-col gap-1 pb-8 pt-2">
        {NAV.map((item) => {
          if (!item.groups) {
            return (
              <li key={item.label}>
                <Link href={item.href} onClick={onClose} className="block rounded-xl px-3 py-3 text-[17px] font-medium text-ink hover:bg-surface">
                  {item.label}
                </Link>
              </li>
            );
          }
          const on = section === item.label;
          return (
            <li key={item.label}>
              <button
                type="button"
                aria-expanded={on}
                onClick={() => setSection(on ? null : item.label)}
                className="flex w-full items-center justify-between rounded-xl px-3 py-3 text-left text-[17px] font-medium text-ink hover:bg-surface"
              >
                {item.label}
                <Chevron open={on} />
              </button>
              {on && (
                <div className="space-y-4 px-3 pb-3 pt-1">
                  {item.groups.map((g) => (
                    <div key={g.title}>
                      <p className="pb-1 text-[13px] font-medium text-muted">{g.title}</p>
                      <ul className="grid grid-cols-1 sm:grid-cols-2">
                        {g.links.map((l) => (
                          <li key={l.href}>
                            <Link href={l.href} onClick={onClose} className="block rounded-lg py-2 text-[15px] text-ink/85 hover:text-orange">
                              {l.label}
                            </Link>
                          </li>
                        ))}
                      </ul>
                    </div>
                  ))}
                </div>
              )}
            </li>
          );
        })}
        <li className="pt-3">
          <Link href="/contact" onClick={onClose} className="btn btn-primary w-full">
            Book a demo
          </Link>
        </li>
      </ul>
    </div>
  );
}

export function Navbar() {
  const path = usePathname();
  const [scrolled, setScrolled] = useState(false);
  // like the dropdowns, the mobile menu belongs to the page it was opened on
  const [openOn, setOpenOn] = useState<string | null>(null);
  const open = openOn === path;
  // the bar is see-through, so its text has to follow what is behind it
  const [overDark, setOverDark] = useState(false);
  const dark = overDark && !open;

  useEffect(() => {
    let raf = 0;
    const read = () => {
      raf = 0;
      setScrolled(window.scrollY > 24);
      const mid = 36; // half the bar's height
      setOverDark(
        Array.from(document.querySelectorAll("main > section.bg-ink, footer.bg-black")).some((el) => {
          const b = el.getBoundingClientRect();
          return b.top <= mid && b.bottom > mid;
        }),
      );
    };
    const onScroll = () => {
      if (!raf) raf = requestAnimationFrame(read);
    };
    read();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll);
    return () => {
      if (raf) cancelAnimationFrame(raf);
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
    };
  }, [path]);

  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setOpenOn(null);
    document.addEventListener("keydown", onKey);
    return () => document.removeEventListener("keydown", onKey);
  }, [open]);

  const close = () => setOpenOn(null);

  return (
    <header
      className={`fixed inset-x-0 top-0 z-50 transition-all duration-500 ${
        scrolled || open
          ? open
            ? "bg-white/95 shadow-[0_1px_0_rgba(0,0,0,0.06)] backdrop-blur-xl"
            : dark
              ? "bg-ink/55 shadow-[0_1px_0_rgba(255,255,255,0.08)] backdrop-blur-xl"
              : "bg-white/35 shadow-[0_1px_0_rgba(0,0,0,0.06)] backdrop-blur-xl"
          : "bg-transparent"
      }`}
    >
      <nav aria-label="Main" className="reveal-group stagger-slow container-x flex h-[72px] items-center justify-between">
        <Link href="/" aria-label="ShopCube home" onClick={close}>
          <Logo />
        </Link>

        <DesktopLinks dark={dark} path={path} />

        <div className="flex items-center gap-3">
          <Link href="/contact" className={`btn btn-primary btn-nav-demo btn-sm hidden sm:inline-flex ${dark ? "btn-on-dark" : ""}`}>
            Book a demo
          </Link>
          <button
            type="button"
            className="grid h-10 w-10 place-items-center rounded-full border border-ink/10 bg-white/70 lg:hidden"
            aria-expanded={open}
            aria-label={open ? "Close menu" : "Open menu"}
            onClick={() => setOpenOn(open ? null : path)}
          >
            <span className="relative block h-3 w-4">
              <span className={`absolute left-0 top-0 h-[1.5px] w-4 bg-ink transition-transform ${open ? "translate-y-[5.5px] rotate-45" : ""}`} />
              <span className={`absolute left-0 top-[5.5px] h-[1.5px] w-4 bg-ink transition-opacity ${open ? "opacity-0" : ""}`} />
              <span className={`absolute left-0 top-[11px] h-[1.5px] w-4 bg-ink transition-transform ${open ? "-translate-y-[5.5px] -rotate-45" : ""}`} />
            </span>
          </button>
        </div>
      </nav>

      <MobileMenu open={open} onClose={close} />
    </header>
  );
}
