import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { Reveal } from "@/components/ui/Reveal";
import { PageHero } from "@/components/site/PageHero";
import { Accordion } from "@/components/site/Accordion";
import {
  ArrowRight,
  EmailLine,
  Heading,
  Icon,
  IconTile,
} from "@/components/site/blocks";
import { IconChip, Journey } from "@/components/site/visuals";
import {
  CONSULTANT_GUIDE_URL,
  CONSULTANT_TRACK,
  CONTACT_EMAIL,
  PARTNERS_INTRO,
  PARTNER_FAQ,
  PARTNER_PLATFORM,
  PARTNER_STEPS,
  RESELLER_TRACK,
  VENDOR_TRACK,
} from "@/lib/site";

export const metadata: Metadata = {
  title: "Partner Network | ShopCube",
  description: PARTNERS_INTRO,
};

const PLATFORM_ICONS = ["pos", "website", "admin", "food-safety"];

/** A dashed line from a platform card to the mark in the middle. */
function Spoke() {
  return (
    <svg width="56" height="4" viewBox="0 0 56 4" fill="none" aria-hidden className="hidden shrink-0 lg:block">
      <path d="M0 2h56" stroke="rgba(255,255,255,.4)" strokeWidth="1.6" className="dash-flow" />
    </svg>
  );
}

/** One of the two partner tracks: a photo beside who it is for, what partners get, and how to join. */
function Track({
  id,
  title,
  track,
  img,
  alt,
  caption,
  flip,
  actions,
}: {
  id: string;
  title: string;
  track: {
    text: string;
    who: string[];
    whoIcons: string[];
    points: { icon: string; title: string; text: string }[];
  };
  img: string;
  alt: string;
  caption: string;
  flip?: boolean;
  actions: React.ReactNode;
}) {
  return (
    <div
      id={id}
      className="grid scroll-mt-28 items-center gap-10 lg:grid-cols-2 lg:gap-16"
    >
      <Reveal as="figure" className={`relative ${flip ? "lg:order-2" : ""}`}>
        <div className="relative aspect-[3/2] overflow-hidden rounded-[28px] bg-surface">
          <Image
            src={img}
            alt={alt}
            fill
            sizes="(min-width: 1024px) 560px, 92vw"
            className="object-cover"
          />
        </div>
        <figcaption className="mt-4 text-[14px] text-muted">
          {caption}
        </figcaption>
      </Reveal>
      <Reveal>
        <h2 className="font-display heading-tight text-[32px] font-semibold text-ink sm:text-[40px]">
          {title}
        </h2>
        <p className="mt-5 max-w-[560px] text-pretty text-[16px] leading-relaxed text-muted">
          {track.text}
        </p>
        <ul className="mt-6 flex flex-wrap gap-2" aria-label="Who this is for">
          {track.who.map((w, i) => (
            <li key={w}>
              <IconChip icon={track.whoIcons[i]}>{w}</IconChip>
            </li>
          ))}
        </ul>
        <ul className="mt-7 grid gap-3 sm:grid-cols-2" aria-label="What partners get">
          {track.points.map((b) => (
            <li key={b.title} className="rounded-[20px] bg-canvas p-5 ring-1 ring-ink/6">
              <span style={{ color: "var(--app-main)" }}>
                <Icon name={b.icon} size={22} />
              </span>
              <p className="font-display mt-3 text-[16.5px] font-semibold tracking-[-0.01em] text-ink">
                {b.title}
              </p>
              <p className="mt-1 text-pretty text-[13.5px] leading-snug text-muted">
                {b.text}
              </p>
            </li>
          ))}
        </ul>
        <div className="mt-9 flex flex-wrap items-center gap-x-6 gap-y-4">
          {actions}
        </div>
      </Reveal>
    </div>
  );
}

export default function PartnersPage() {
  return (
    <>
      <PageHero
        title="Built with the consultants and wholesale food suppliers"
        muted="restaurants rely on."
        lede={PARTNERS_INTRO}
        actions={
          <>
            <Link
              href="/partners/consultants"
              data-magnetic
              className="btn btn-primary"
            >
              Join as a Consultant
            </Link>
            <Link href="/partners/vendors" className="btn btn-secondary">
              Join as a Vendor / Supplier
            </Link>
            <EmailLine lead="General enquiries:" className="w-full pt-2" />
          </>
        }
        visual={
          <Reveal group className="grid grid-cols-2 gap-4">
            {[
              {
                href: "#consultants",
                img: "/images/partner-consultant.jpg",
                name: "Consultant Track",
                text: "Food safety, HACCP, EHO & launch consultants",
              },
              {
                href: "#vendors",
                img: "/images/partner-vendor.jpg",
                name: "Vendor / Supplier Track",
                text: "Wholesale rice, dry goods, fresh produce, dairy & packaging",
              },
            ].map((t, i) => (
              <a
                key={t.name}
                href={t.href}
                className={`group block overflow-hidden rounded-[24px] bg-white shadow-[0_30px_60px_-40px_rgba(20,14,40,.45)] ${i ? "mt-10" : ""}`}
              >
                <div className="relative aspect-[4/5] overflow-hidden">
                  <Image
                    src={t.img}
                    alt=""
                    fill
                    sizes="(min-width: 1024px) 260px, 45vw"
                    priority
                    className="object-cover transition-transform duration-[1200ms] group-hover:scale-[1.04]"
                  />
                </div>
                <div className="p-4 sm:p-5">
                  <p className="font-display flex items-center justify-between gap-2 text-[15px] font-semibold text-ink sm:text-[16px]">
                    {t.name}
                    <ArrowRight size={14} />
                  </p>
                  <p className="mt-1 text-[13px] leading-snug text-muted">
                    {t.text}
                  </p>
                </div>
              </a>
            ))}
          </Reveal>
        }
      />

      <section className="bg-white py-20 lg:py-28">
        <div className="container-x space-y-24 lg:space-y-32">
          <Track
            id="consultants"
            title="Consultant Partners"
            track={CONSULTANT_TRACK}
            img="/images/partner-consultant.jpg"
            alt="A hospitality consultant reviewing operations with a venue team"
            caption="From HACCP plans & allergen controls to multi-site launch playbooks"
            actions={
              <>
                <Link href="/partners/consultants" className="btn btn-primary">
                  Join as a Consultant
                </Link>
                <Link
                  href={CONSULTANT_GUIDE_URL}
                  className="inline-flex items-center gap-2 text-[15px] font-medium text-ink underline decoration-ink/25 underline-offset-4 hover:decoration-ink"
                >
                  Read our Food Safety Consultant guide{" "}
                  <ArrowRight size={14} />
                </Link>
              </>
            }
          />
          <Track
            id="vendors"
            flip
            title="Vendor & Supplier Partners"
            track={VENDOR_TRACK}
            img="/images/partner-vendor.jpg"
            alt="Wholesale food stock ready for delivery to restaurant kitchens"
            caption="For wholesale rice, dry goods, fresh produce & catering food suppliers selling to restaurants"
            actions={
              <>
                <Link href="/partners/vendors" className="btn btn-primary">
                  Join as a Vendor / Supplier
                </Link>
                <a
                  href={`mailto:${CONTACT_EMAIL}?subject=Wholesale%20supply`}
                  className="inline-flex items-center gap-2 text-[15px] font-medium text-ink underline decoration-ink/25 underline-offset-4 hover:decoration-ink"
                >
                  Ask about wholesale supply
                </a>
              </>
            }
          />
        </div>
      </section>

      {/* the third track, kept to what is agreed: no terms or rates yet */}
      <section className="bg-white pb-20 lg:pb-28">
        <div className="container-x">
          <Reveal>
            <Link
              href={RESELLER_TRACK.href}
              id="resellers"
              className="group grid scroll-mt-28 overflow-hidden rounded-[32px] bg-ink text-white md:grid-cols-[minmax(0,0.9fr)_minmax(0,1.1fr)]"
            >
              <div className="relative min-h-[260px] overflow-hidden md:min-h-[340px]">
                <Image
                  src={RESELLER_TRACK.img}
                  alt="A ShopCube representative showing a till to a café owner at the counter"
                  fill
                  sizes="(min-width: 768px) 520px, 92vw"
                  className="object-cover transition-transform duration-[1200ms] group-hover:scale-[1.03]"
                />
              </div>
              <div className="flex flex-col justify-center p-8 sm:p-10 lg:p-14">
                <p className="text-[14px] font-medium text-white/55">Resellers</p>
                <h2 className="font-display heading-tight mt-2 text-balance text-[30px] font-semibold sm:text-[38px]">
                  {RESELLER_TRACK.title}
                </h2>
                <p className="mt-4 max-w-[460px] text-pretty text-[16px] leading-relaxed text-white/65">
                  {RESELLER_TRACK.text}
                </p>
                <span className="btn btn-white mt-8 w-fit">
                  {RESELLER_TRACK.cta} <ArrowRight size={15} />
                </span>
              </div>
            </Link>
          </Reveal>
        </div>
      </section>

      {/* the platform partners plug into */}
      <section className="bg-ink py-20 text-white lg:py-28">
        <div className="container-x">
          <Heading
            dark
            title="Where consultants and wholesale suppliers fit"
            muted="into daily restaurant operations."
            lede="ShopCube replaces fragmented till, web ordering, and compliance binders with one shared database across every branch."
          />
          {/* the four parts of the platform around the one database they share */}
          <Reveal className="mt-12 grid items-center gap-4 lg:mt-14 lg:grid-cols-[minmax(0,1fr)_auto_minmax(0,1fr)] lg:gap-0">
            {[0, 1].map((side) => (
              <ul key={side} className={`grid gap-4 ${side ? "lg:order-3" : ""}`}>
                {PARTNER_PLATFORM.slice(side * 2, side * 2 + 2).map((p, i) => (
                  <li key={p.title} className="flex items-center">
                    {side === 1 && <Spoke />}
                    <div className="flex flex-1 gap-5 rounded-[28px] bg-white/[.06] p-6">
                      <IconTile name={PLATFORM_ICONS[side * 2 + i]} tone={(side + i) % 2 ? "accent" : "main"} />
                      <div>
                        <h3 className="font-display text-[19px] font-semibold tracking-[-0.02em]">{p.title}</h3>
                        <p className="mt-1.5 text-pretty text-[14px] leading-relaxed text-white/60">{p.text}</p>
                      </div>
                    </div>
                    {side === 0 && <Spoke />}
                  </li>
                ))}
              </ul>
            ))}
            <div className="relative mx-auto grid h-[132px] w-[132px] place-items-center lg:order-2">
              <span className="soft-pulse absolute inset-0 rounded-full border border-orange" aria-hidden />
              <span className="grid h-[112px] w-[112px] place-items-center rounded-full bg-white">
                <Image src="/images/shopcube-mark.png" alt="ShopCube" width={128} height={128} className="h-16 w-16" />
              </span>
            </div>
          </Reveal>
        </div>
      </section>

      <section className="bg-canvas py-20 lg:py-28">
        <div className="container-x">
          <Heading
            title="From application to supplying or advising restaurants"
            muted="in three steps."
          />
          <div className="mt-12 lg:mt-14">
            <Journey items={PARTNER_STEPS} />
          </div>
        </div>
      </section>

      <section className="bg-white py-20 lg:py-28">
        <div className="container-x grid gap-12 lg:grid-cols-[minmax(0,0.8fr)_minmax(0,1.2fr)] lg:gap-16">
          <div>
            <Heading
              title="Partner FAQ."
              muted="Common questions before applying."
            />
            <Reveal className="mt-10 rounded-[28px] bg-surface p-7 lg:p-8">
              <h3 className="font-display text-[20px] font-semibold tracking-[-0.02em] text-ink">
                General partnership enquiries
              </h3>
              <p className="mt-3 text-pretty text-[15px] leading-relaxed text-muted">
                Want to discuss supplying a multi-site restaurant group,
                regional wholesale distribution, or an advisory partnership?
                Reach our partnerships team directly.
              </p>
              <EmailLine lead="Email" className="mt-5" />
              <div className="mt-6 flex flex-wrap gap-3">
                <Link
                  href="/partners/consultants"
                  className="btn btn-secondary btn-sm"
                >
                  Consultant signup
                </Link>
                <Link
                  href="/partners/vendors"
                  className="btn btn-secondary btn-sm"
                >
                  Vendor / Supplier signup
                </Link>
              </div>
            </Reveal>
          </div>
          <Reveal>
            <Accordion items={PARTNER_FAQ} />
          </Reveal>
        </div>
      </section>
    </>
  );
}
