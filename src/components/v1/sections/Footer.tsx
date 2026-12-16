"use client";

import Image from "next/image";

const SC = "https://www.shopcube.co.uk";

const GROUPS: { title: string; links: { label: string; href: string }[] }[] = [
  {
    title: "Platform",
    links: [
      { label: "POS", href: `${SC}/products/pos` },
      { label: "Online ordering", href: `${SC}/products/website` },
      { label: "Payments", href: `${SC}/products/payments` },
      { label: "Kitchen management", href: "#products" },
      { label: "Hardware", href: `${SC}/hardware` },
    ],
  },
  {
    title: "Solutions",
    links: [
      { label: "Restaurants", href: "#business-types" },
      { label: "Takeaways", href: "#business-types" },
      { label: "Caf\u00e9s", href: "#business-types" },
      { label: "Bars and pubs", href: "#business-types" },
      { label: "Multi-location", href: "#business-types" },
    ],
  },
  {
    title: "Products",
    links: [
      { label: "Customer directory", href: `${SC}/products/customer-directory` },
      { label: "Loyalty", href: `${SC}/products/loyalty` },
      { label: "Marketing", href: `${SC}/products/marketing` },
      { label: "Gift cards", href: "#customers" },
      { label: "Food & Safety", href: `${SC}/tempcheck` },
    ],
  },
  {
    title: "Resources",
    links: [
      { label: "FAQs", href: "#faq" },
      { label: "How-to guides", href: `${SC}/how-to` },
      { label: "Pricing", href: "#pricing" },
      { label: "Contact", href: `${SC}/contact` },
    ],
  },
  {
    title: "Company",
    links: [
      { label: "About us", href: `${SC}/story` },
      { label: "Partner network", href: `${SC}/partners` },
      { label: "Services", href: `${SC}/services` },
      { label: "Contact us", href: `${SC}/contact` },
    ],
  },
];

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

/** Black footer: full logo, five link groups and a bottom bar. */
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

        <div className="reveal-group mt-14 grid gap-10 sm:grid-cols-2 lg:mt-16 lg:grid-cols-5 lg:gap-8">
          {GROUPS.map((g) => (
            <div key={g.title}>
              <p className="text-[14px] font-medium text-white">{g.title}</p>
              <ul className="mt-4 space-y-3">
                {g.links.map((l) => (
                  <li key={`${g.title}-${l.label}`}>
                    <a href={l.href} className="text-[14px] text-white/60 transition-colors hover:text-white">
                      {l.label}
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </div>
      <div className="container-x">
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
            <a href="https://www.shopcube.co.uk/contact" aria-label="Talk to ShopCube" className="inline-flex items-center gap-2 rounded-full border border-white/20 px-3.5 py-2 text-[13px] text-white/80 transition-colors hover:border-orange hover:text-orange">
              <PhoneIcon />
              Talk to us
            </a>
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
