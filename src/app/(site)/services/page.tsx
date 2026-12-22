import type { Metadata } from "next";
import Link from "next/link";
import { Reveal } from "@/components/ui/Reveal";
import { PageHero } from "@/components/site/PageHero";
import {
  ArrowRight,
  CtaPanel,
  Heading,
  IconTile,
  Tablet,
} from "@/components/site/blocks";
import { TillScreen } from "@/components/v2/sections/ProductScreens";
import { PRODUCTS, SERVICES, SERVICES_INTRO, SHOW_PRICING, productHref } from "@/lib/site";

export const metadata: Metadata = {
  title: "Services & Onboarding | ShopCube",
  description: SERVICES_INTRO,
};

const TONES = ["main", "accent", "dark"] as const;

export default function ServicesPage() {
  return (
    <>
      <PageHero
        title="More than software —"
        muted="we're here to get you up and running."
        lede={SERVICES_INTRO}
        actions={
          <>
            <Link href="/contact" data-magnetic className="btn btn-primary">
              Get in touch
            </Link>
            {SHOW_PRICING && (
              <Link href="/#pricing" className="btn btn-secondary">
                See pricing
              </Link>
            )}
          </>
        }
        visual={
          <Reveal>
            <Tablet label="ShopCube POS till with menu categories and an open order">
              <TillScreen />
            </Tablet>
          </Reveal>
        }
      />

      {/* the products, each with its own page */}
      <section id="products" className="scroll-mt-24 bg-white py-20 lg:py-28">
        <div className="container-x">
          <Heading
            title="Everything your business runs on."
            muted="One synced platform."
          />
          <Reveal
            group
            stagger="fast"
            as="ul"
            className="mt-12 grid gap-4 sm:grid-cols-2 lg:mt-14 lg:grid-cols-3 xl:grid-cols-4"
          >
            {PRODUCTS.map((p, i) => (
              <li key={p.slug}>
                <Link
                  href={productHref(p.slug)}
                  className="group flex h-full flex-col rounded-[24px] border border-ink/10 bg-white p-6 transition-all duration-500 hover:-translate-y-1 hover:border-ink/20 hover:shadow-[0_24px_50px_-30px_rgba(20,14,40,.35)]"
                >
                  <IconTile name={p.slug} tone={TONES[i % 3]} />
                  <h3 className="font-display mt-6 text-[20px] font-semibold tracking-[-0.02em] text-ink">
                    {p.name}
                  </h3>
                  <p className="mt-2 flex-1 text-[14.5px] leading-relaxed text-muted">
                    {p.tagline}
                  </p>
                  <span className="mt-5 inline-flex items-center gap-2 text-[14px] font-medium text-ink transition-colors group-hover:text-orange">
                    Learn more <ArrowRight size={14} />
                  </span>
                </Link>
              </li>
            ))}
            <li>
              <Link
                href="/hardware"
                className="group flex h-full flex-col rounded-[24px] bg-ink p-6 text-white transition-all duration-500 hover:-translate-y-1 hover:shadow-[0_24px_50px_-30px_rgba(20,14,40,.6)]"
              >
                <IconTile name="hardware" tone="dark" />
                <h3 className="font-display mt-6 text-[20px] font-semibold tracking-[-0.02em]">
                  Hardware
                </h3>
                <p className="mt-2 flex-1 text-[14.5px] leading-relaxed text-white/65">
                  The tills and devices we supply and install as part of your
                  setup.
                </p>
                <span className="mt-5 inline-flex items-center gap-2 text-[14px] font-medium transition-colors group-hover:text-orange">
                  See the hardware <ArrowRight size={14} />
                </span>
              </Link>
            </li>
          </Reveal>
        </div>
      </section>

      {/* setup and support, each one a target for the navbar's Services menu */}
      <section id="setup" className="scroll-mt-24 bg-canvas py-20 lg:py-28">
        <div className="container-x">
          <Heading
            title="Setup & support."
            muted="With you every step of the way."
          />
          <Reveal
            group
            as="ul"
            className="mt-12 grid gap-4 md:grid-cols-2 lg:mt-14"
          >
            {SERVICES.map((s, i) => (
              <li
                key={s.id}
                id={s.id}
                className="scroll-mt-28 rounded-[28px] border border-ink/8 bg-white p-7 lg:p-9"
              >
                <div className="flex items-start gap-5">
                  <IconTile name={s.id} tone={TONES[i % 3]} size="lg" />
                  <div>
                    <p className="font-display text-[13px] font-semibold text-ink/40 tabular-nums">
                      0{i + 1}
                    </p>
                    <h3 className="font-display mt-1 text-[22px] font-semibold tracking-[-0.02em] text-ink">
                      {s.title}
                    </h3>
                    <p className="mt-3 text-pretty text-[15px] leading-relaxed text-muted">
                      {s.text}
                    </p>
                  </div>
                </div>
              </li>
            ))}
          </Reveal>
        </div>
      </section>

      <CtaPanel
        title="Tell us what your business needs."
        text="Every setup is a little different — get in touch and we'll figure out what launch actually looks like for you."
        secondary={SHOW_PRICING ? { href: "/#pricing", label: "See pricing" } : undefined}
      />
    </>
  );
}
