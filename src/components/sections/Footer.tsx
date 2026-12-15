"use client";

import { Logo } from "@/components/nav/Navbar";
import { useVariant } from "@/components/variant/variantStore";

const COLS = [
  { title: "Platform", links: ["Point of sale", "Online ordering", "Kitchen display", "Self-service kiosk", "Payments"] },
  { title: "Solutions", links: ["Restaurants", "Takeaways", "Cafés", "Bars & pubs", "Multi-location"] },
  { title: "Company", links: ["About", "Support", "Contact", "Privacy", "Terms"] },
];

const COMPANY_LINKS = ["About us", "Platform", "Hardware", "Privacy policy"];

function XIcon() {
  return (
    <svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor" aria-hidden>
      <path d="M18.9 2H22l-7.3 8.4L23 22h-6.8l-5.3-6.9L4.8 22H1.7l7.8-8.9L0 2h6.9l4.8 6.3L18.9 2Zm-1.2 18h1.9L6.4 3.9H4.4L17.7 20Z" />
    </svg>
  );
}

function LinkedInIcon() {
  return (
    <svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor" aria-hidden>
      <path d="M20.4 2H3.6A1.6 1.6 0 0 0 2 3.6v16.8A1.6 1.6 0 0 0 3.6 22h16.8a1.6 1.6 0 0 0 1.6-1.6V3.6A1.6 1.6 0 0 0 20.4 2ZM8 19H5V9.5h3V19ZM6.5 8.2a1.7 1.7 0 1 1 0-3.4 1.7 1.7 0 0 1 0 3.4ZM19 19h-3v-4.6c0-1.1 0-2.5-1.5-2.5s-1.8 1.2-1.8 2.4V19h-3V9.5h2.9v1.3h.1a3.2 3.2 0 0 1 2.8-1.5c3 0 3.6 2 3.6 4.6V19Z" />
    </svg>
  );
}

function InstagramIcon() {
  return (
    <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" aria-hidden>
      <rect x="3" y="3" width="18" height="18" rx="5" />
      <circle cx="12" cy="12" r="4" />
      <circle cx="17.3" cy="6.7" r="1" fill="currentColor" stroke="none" />
    </svg>
  );
}

function PhoneIcon() {
  return (
    <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden>
      <path d="M5 3h4l2 5-2.5 1.5a11 11 0 0 0 6 6L16 13l5 2v4a2 2 0 0 1-2 2A17 17 0 0 1 3 5a2 2 0 0 1 2-2Z" />
    </svg>
  );
}

/** Variant 02: black footer with the mark, a two-tone tagline, a links column and a bottom bar. */
function FooterB() {
  return (
    <footer className="bg-black text-white">
      <div className="container-x grid gap-12 pb-14 pt-16 lg:grid-cols-[1fr_auto] lg:gap-20 lg:pb-16 lg:pt-20">
        <div>
          <span className="relative grid h-10 w-10 place-items-center rounded-[11px] bg-orange">
            <span className="h-3.5 w-3.5 rounded-[3px] bg-white" />
          </span>
          <p className="font-display heading-tight mt-9 text-[32px] font-semibold sm:text-[40px] lg:text-[44px]">
            Everything your business needs,
            <br />
            <span className="text-white/45">All working together</span>
            <span className="text-orange">.</span>
          </p>
        </div>
        <div className="lg:pt-2">
          <p className="text-[14px] font-medium text-white">Company</p>
          <ul className="mt-4 space-y-3">
            {COMPANY_LINKS.map((l) => (
              <li key={l}>
                <a href="#" className="text-[14px] text-white/60 transition-colors hover:text-white">
                  {l}
                </a>
              </li>
            ))}
          </ul>
        </div>
      </div>
      <div className="container-x pb-16 lg:pb-0">
        <div className="flex flex-col gap-5 border-t border-white/12 py-8 text-[13.5px] text-white/55 sm:flex-row sm:items-center sm:justify-between lg:border-x lg:px-7 lg:py-10">
          <p>© {new Date().getFullYear()} ShopCube.</p>
          <div className="flex items-center gap-5">
            <a href="#" aria-label="ShopCube on X" className="text-white/80 transition-colors hover:text-orange">
              <XIcon />
            </a>
            <a href="#" aria-label="ShopCube on LinkedIn" className="text-white/80 transition-colors hover:text-orange">
              <LinkedInIcon />
            </a>
            <a href="#" aria-label="ShopCube on Instagram" className="text-white/80 transition-colors hover:text-orange">
              <InstagramIcon />
            </a>
            <a href="tel:+440000000000" aria-label="Call ShopCube" className="inline-flex items-center gap-2 rounded-full border border-white/20 px-3.5 py-2 text-[13px] text-white/80 transition-colors hover:border-orange hover:text-orange">
              <PhoneIcon />
              Call us
            </a>
            <span className="grid h-10 w-10 place-items-center rounded-full border border-white/20 font-display text-[9px] font-semibold leading-none text-white/80">
              SC
            </span>
          </div>
        </div>
      </div>
    </footer>
  );
}

function FooterA() {
  return (
    <footer className="border-t border-ink/8 py-14">
      <div className="container-x grid gap-12 lg:grid-cols-[1.4fr_1fr_1fr_1fr]">
        <div>
          <Logo />
          <p className="mt-5 max-w-[320px] text-[14.5px] leading-relaxed text-muted">
            Technology and tools that help hospitality businesses manage their daily operations, payments, teams, customers and performance.
          </p>
        </div>
        {COLS.map((c) => (
          <div key={c.title}>
            <p className="label-caps text-ink/70">{c.title}</p>
            <ul className="mt-4 space-y-2.5">
              {c.links.map((l) => (
                <li key={l}>
                  <a href="#" className="text-[14.5px] text-ink/80 transition-colors hover:text-orange">
                    {l}
                  </a>
                </li>
              ))}
            </ul>
          </div>
        ))}
      </div>
      <div className="container-x mt-12 flex flex-col gap-3 border-t border-ink/8 pt-6 text-[12.5px] text-muted sm:flex-row sm:items-center sm:justify-between">
        <p>© {new Date().getFullYear()} ShopCube. All rights reserved.</p>
        <p>Placeholder photography is for layout only and will be replaced.</p>
      </div>
    </footer>
  );
}

export function Footer() {
  const isB = useVariant() === "b";
  return isB ? <FooterB /> : <FooterA />;
}
