"use client";

import Image from "next/image";
import Link from "next/link";
import { CONTACT_EMAIL, FOOD_SAFETY_URL, HARDWARE, PRODUCTS, SHOW_PRICING, STORY_URL, productHref } from "@/lib/site";

const GROUPS: { title: string; links: { label: string; href: string }[] }[] = [
  {
    title: "Products",
    links: PRODUCTS.slice(0, 5).map((p) => ({ label: p.name, href: productHref(p.slug) })),
  },
  {
    title: "More products",
    links: PRODUCTS.slice(5).map((p) => ({ label: p.name, href: productHref(p.slug) })),
  },
  {
    title: "Hardware",
    links: [
      { label: "All hardware", href: "/hardware" },
      ...HARDWARE.filter((c) => ["handheld", "kitchen-display", "desktop", "kiosk"].includes(c.id)).map((c) => ({
        label: c.name,
        href: `/hardware#${c.id}`,
      })),
    ],
  },
  {
    title: "Partners",
    links: [
      { label: "Partner network", href: "/partners" },
      { label: "Consultants", href: "/partners/consultants" },
      { label: "Vendors & suppliers", href: "/partners/vendors" },
      { label: "Resellers", href: "/partners/resellers" },
      { label: "Food & Safety", href: FOOD_SAFETY_URL },
    ],
  },
  {
    title: "Company",
    links: [
      { label: "Services", href: "/services" },
      ...(SHOW_PRICING ? [{ label: "Pricing", href: "/#pricing" }] : []),
      { label: "How-to videos", href: "/how-to" },
      { label: "Blog & guides", href: "/blog" },
      { label: "How it fits together", href: STORY_URL },
      { label: "Contact", href: "/contact" },
    ],
  },
];

/** Internal pages use client navigation; the few pages still on shopcube.co.uk open as plain links. */
function FooterLink({ href, children, className }: { href: string; children: React.ReactNode; className: string }) {
  return href.startsWith("http") ? (
    <a href={href} className={className}>
      {children}
    </a>
  ) : (
    <Link href={href} className={className}>
      {children}
    </Link>
  );
}

function PhoneIcon() {
  return (
    <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden>
      <path d="M5 3h4l2 5-2.5 1.5a11 11 0 0 0 6 6L16 13l5 2v4a2 2 0 0 1-2 2A17 17 0 0 1 3 5a2 2 0 0 1 2-2Z" />
    </svg>
  );
}

/** Black footer: full logo, five link groups to the site's pages and a bottom bar. */
export function Footer() {
  return (
    <footer className="bg-black text-white">
      <div className="container-x pb-14 pt-[51px] lg:pb-16 lg:pt-16">
        <Image
          src="/images/shopcube-logo.png"
          alt="ShopCube"
          width={1100}
          height={250}
          className="h-[51px] w-auto"
        />

        <div className="reveal-group mt-14 grid grid-cols-2 gap-x-6 gap-y-10 sm:grid-cols-3 lg:mt-16 lg:grid-cols-5 lg:gap-8">
          {GROUPS.map((g) => (
            <div key={g.title}>
              <p className="text-[14px] font-medium text-white">{g.title}</p>
              <ul className="mt-4 space-y-3">
                {g.links.map((l) => (
                  <li key={`${g.title}-${l.label}`}>
                    <FooterLink href={l.href} className="text-[14px] text-white/60 transition-colors hover:text-white">
                      {l.label}
                    </FooterLink>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </div>
      <div className="container-x">
        <div className="flex flex-col gap-5 border-t border-white/12 py-8 text-[13.5px] text-white/55 sm:flex-row sm:items-center sm:justify-between lg:border-x lg:px-7 lg:py-10">
          <p>
            © {new Date().getFullYear()} ShopCube Ltd. All rights reserved.{" "}
            <a href={`mailto:${CONTACT_EMAIL}`} className="text-white/75 transition-colors hover:text-white">
              {CONTACT_EMAIL}
            </a>
          </p>
          <div className="flex items-center gap-5">
            <Link href="/contact" className="inline-flex items-center gap-2 rounded-full border border-white/20 px-3.5 py-2 text-[13px] text-white/80 transition-colors hover:border-orange hover:text-orange">
              <PhoneIcon />
              Talk to us
            </Link>
            <Image
              src="/images/shopcube-mark.png"
              alt=""
              width={256}
              height={256}
              className="h-7 w-7"
            />
          </div>
        </div>
      </div>
    </footer>
  );
}
