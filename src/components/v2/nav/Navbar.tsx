"use client";

import Image from "next/image";
import Link from "next/link";
import { useEffect, useState } from "react";

const LINKS = [
  { href: "#platform", label: "Platform" },
  { href: "#products", label: "Products" },
  { href: "#food-safety", label: "Food & Safety" },
  { href: "#pricing", label: "Pricing" },
  { href: "#faq", label: "FAQ" },
];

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

function DesktopLinks({ dark }: { dark: boolean }) {
  return (
    <ul className="hidden items-center gap-9 lg:flex">
      {LINKS.map((l) => (
        <li key={l.href}>
          <a href={l.href} className={`text-[14px] font-medium transition-colors duration-300 hover:text-orange ${dark ? "text-white/90" : "text-ink/75"}`}>
            {l.label}
          </a>
        </li>
      ))}
    </ul>
  );
}

export function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);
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
  }, []);

  return (
    <header
      className={`fixed inset-x-0 top-0 z-50 transition-all duration-500 ${
        scrolled || open
          ? open
            ? "bg-white/90 shadow-[0_1px_0_rgba(0,0,0,0.06)] backdrop-blur-xl"
            : dark
              ? "bg-ink/55 shadow-[0_1px_0_rgba(255,255,255,0.08)] backdrop-blur-xl"
              : "bg-white/35 shadow-[0_1px_0_rgba(0,0,0,0.06)] backdrop-blur-xl"
          : "bg-transparent"
      }`}
    >
      <nav className="reveal-group stagger-slow container-x flex h-[72px] items-center justify-between">
        <Link href="#" aria-label="ShopCube home" onClick={() => setOpen(false)}>
          <Logo />
        </Link>

        <DesktopLinks dark={dark} />

        <div className="flex items-center gap-3">
          <a href="#demo" className={`btn btn-primary btn-nav-demo btn-sm hidden sm:inline-flex ${dark ? "btn-on-dark" : ""}`}>
            Book a demo
          </a>
          <button
            type="button"
            className="grid h-10 w-10 place-items-center rounded-full border border-ink/10 bg-white/70 lg:hidden"
            aria-expanded={open}
            aria-label="Toggle navigation"
            onClick={() => setOpen((v) => !v)}
          >
            <span className="relative block h-3 w-4">
              <span
                className={`absolute left-0 top-0 h-[1.5px] w-4 bg-ink transition-transform ${open ? "translate-y-[5.5px] rotate-45" : ""}`}
              />
              <span
                className={`absolute left-0 top-[5.5px] h-[1.5px] w-4 bg-ink transition-opacity ${open ? "opacity-0" : ""}`}
              />
              <span
                className={`absolute left-0 top-[11px] h-[1.5px] w-4 bg-ink transition-transform ${open ? "-translate-y-[5.5px] -rotate-45" : ""}`}
              />
            </span>
          </button>
        </div>
      </nav>

      <div
        className={`overflow-hidden transition-[max-height] duration-500 lg:hidden ${open ? "max-h-[420px]" : "max-h-0"}`}
      >
        <ul className="container-x flex flex-col gap-1 pb-6 pt-2">
          {LINKS.map((l) => (
            <li key={l.href}>
              <a
                href={l.href}
                onClick={() => setOpen(false)}
                className="block rounded-xl px-3 py-3 text-[17px] font-medium text-ink hover:bg-surface"
              >
                {l.label}
              </a>
            </li>
          ))}
          <li className="pt-3">
            <a href="#demo" onClick={() => setOpen(false)} className="btn btn-primary w-full">
              Book a demo
            </a>
          </li>
        </ul>
      </div>
    </header>
  );
}
