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
import { TONES } from "@/components/site/visuals";
import { TillScreen } from "@/components/v2/sections/ProductScreens";
import { PRODUCTS, SERVICES, SERVICES_INTRO, SHOW_PRICING, productHref } from "@/lib/site";

export const metadata: Metadata = {
  title: "Services & Onboarding | ShopCube",
  description: SERVICES_INTRO,
};

const PHASES = [
  { id: "before", title: "Before you open" },
  { id: "after", title: "After launch" },
] as const;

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
          {/* the six services as a route: what happens before you open, and what carries on after */}
          <div className="mt-12 grid gap-5 lg:mt-14 lg:grid-cols-2">
            {PHASES.map((ph, pi) => (
              <Reveal
                key={ph.id}
                className={`rounded-[32px] p-6 sm:p-8 ${pi ? "bg-ink text-white" : "border border-ink/8 bg-white"}`}
              >
                <div className="flex items-center justify-between gap-4">
                  <h3 className="font-display text-[24px] font-semibold tracking-[-0.02em]">
                    {ph.title}
                  </h3>
                  <span
                    className="font-display grid h-10 w-10 place-items-center rounded-full text-[15px] font-semibold tabular-nums"
                    style={{
                      background: "var(--step, var(--orange))",
                      color: "var(--on-step, var(--on-accent))",
                    }}
                  >
                    {pi + 1}
                  </span>
                </div>
                <ul className="mt-7">
                  {SERVICES.filter((x) => x.when === ph.id).map((x, i, all) => (
                    <li
                      key={x.id}
                      id={x.id}
                      className="relative flex scroll-mt-28 gap-5 pb-7 last:pb-0"
                    >
                      {i < all.length - 1 && (
                        <span
                          className={`absolute bottom-0 left-7 top-14 w-px -translate-x-1/2 ${pi ? "bg-white/15" : "bg-ink/12"}`}
                          aria-hidden
                        />
                      )}
                      <IconTile name={x.id} tone={TONES[(i + pi) % 3]} size="lg" />
                      <div className="pt-1">
                        <p className="font-display text-[19px] font-semibold leading-snug tracking-[-0.015em]">
                          {x.title}
                        </p>
                        <p
                          className={`mt-1.5 text-pretty text-[14.5px] leading-relaxed ${pi ? "text-white/60" : "text-muted"}`}
                        >
                          {x.short}
                        </p>
                      </div>
                    </li>
                  ))}
                </ul>
              </Reveal>
            ))}
          </div>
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
