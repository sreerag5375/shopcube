"use client";

import Link from "next/link";
import { useEffect, useState } from "react";

const LINKS = [
  { href: "#platform", label: "Platform" },
  { href: "#solutions", label: "Solutions" },
  { href: "#hardware", label: "Hardware" },
  { href: "#support", label: "Resources" },
  { href: "#about", label: "About" },
];

export function Logo({ className = "" }: { className?: string }) {
  return (
    <span className={`inline-flex items-center gap-2.5 ${className}`}>
      <span className="relative grid h-7 w-7 place-items-center rounded-[8px] bg-orange">
        <span className="h-2.5 w-2.5 rounded-[2px] bg-white" />
      </span>
      <span className="font-display text-[19px] font-semibold tracking-[-0.02em] text-ink">
        ShopCube
      </span>
    </span>
  );
}

function DesktopLinks() {
  return (
    <ul className="hidden items-center gap-9 lg:flex">
      {LINKS.map((l) => (
        <li key={l.href}>
          <a href={l.href} className="text-[14px] font-medium text-ink/75 transition-colors hover:text-orange">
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

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <header
      className={`fixed inset-x-0 top-0 z-50 transition-all duration-500 ${
        scrolled || open
          ? "bg-white/85 shadow-[0_1px_0_rgba(0,0,0,0.06)] backdrop-blur-md"
          : "bg-transparent"
      }`}
    >
      <nav className="container-x flex h-[72px] items-center justify-between">
        <Link href="#" aria-label="ShopCube home" onClick={() => setOpen(false)}>
          <Logo />
        </Link>

        <DesktopLinks />

        <div className="flex items-center gap-3">
          <a href="#demo" className="btn btn-primary btn-sm hidden sm:inline-flex">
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
