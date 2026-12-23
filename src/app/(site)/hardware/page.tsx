import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { Reveal } from "@/components/ui/Reveal";
import { PageHero } from "@/components/site/PageHero";
import { CtaPanel, Heading } from "@/components/site/blocks";
import { HARDWARE, HARDWARE_INTRO, SHOW_PRICING, type Device } from "@/lib/site";

export const metadata: Metadata = {
  title: "Hardware | ShopCube",
  description: HARDWARE_INTRO,
};

/** Opens the contact form with the model already named in the message. */
const quoteHref = (model: string) =>
  `/contact?quote=${encodeURIComponent(model)}`;

function DeviceCard({ d }: { d: Device }) {
  return (
    <article className="group flex h-full flex-col overflow-hidden rounded-[28px] border border-ink/8 bg-white">
      {/* the product shots are on white, so they sit in a white well */}
      <div className="relative aspect-square bg-white">
        <Image
          src={d.img}
          alt={d.name}
          fill
          sizes="(min-width: 1280px) 360px, (min-width: 640px) 45vw, 90vw"
          className="object-contain p-6 transition-transform duration-[1200ms] ease-[cubic-bezier(.2,.8,.2,1)] group-hover:scale-[1.04]"
        />
        {d.badge && (
          <span className="absolute left-5 top-5 rounded-full bg-ink px-3 py-1.5 text-[12px] font-medium text-white">
            {d.badge}
          </span>
        )}
      </div>
      <div className="flex flex-1 flex-col border-t border-ink/8 p-6 lg:p-7">
        <h3 className="font-display text-[22px] font-semibold tracking-[-0.02em] text-ink">
          {d.name}
        </h3>
        <ul className="mt-4 space-y-2">
          {d.specs.map((s) => (
            <li
              key={s}
              className="flex gap-3 text-[14px] leading-snug text-ink/80"
            >
              <span
                className="mt-[7px] h-1.5 w-1.5 shrink-0 rounded-full bg-orange"
                aria-hidden
              />
              {s}
            </li>
          ))}
        </ul>
        {d.configs && (
          <div className="mt-5">
            <p className="text-[13px] font-medium text-muted">Configurations</p>
            <ul className="mt-2 flex flex-wrap gap-2">
              {d.configs.map((c) => (
                <li
                  key={c}
                  className="rounded-full bg-surface px-3 py-1.5 text-[13px] text-ink/80"
                >
                  {c}
                </li>
              ))}
            </ul>
          </div>
        )}
        <div className="mt-auto pt-7">
          <Link
            href={quoteHref(d.name)}
            className="btn btn-secondary btn-sm w-full"
            aria-label={`Get a quote for the ${d.name}`}
          >
            Get a quote
          </Link>
        </div>
      </div>
    </article>
  );
}

export default function HardwarePage() {
  return (
    <>
      <PageHero
        title="The tills and devices"
        muted="we supply."
        lede={HARDWARE_INTRO}
        actions={
          <>
            <Link
              href="/contact?topic=hardware"
              data-magnetic
              className="btn btn-primary"
            >
              Talk to us about hardware
            </Link>
            {SHOW_PRICING && (
              <Link href="/#pricing" className="btn btn-secondary">
                See software pricing
              </Link>
            )}
          </>
        }
        visual={
          <Reveal className="relative aspect-[5/4] overflow-hidden rounded-[32px] bg-white shadow-[0_40px_80px_-40px_rgba(20,14,40,.4)]">
            <Image
              src="/images/hardware/swan4.jpg"
              alt="ShopCube POS hardware lineup"
              fill
              priority
              sizes="(min-width: 1024px) 560px, 100vw"
              className="object-contain p-8"
            />
          </Reveal>
        }
      />

      {/* the range at a glance: one device from each family, with how many models it has */}
      <section className="bg-canvas pb-16 lg:pb-20">
        <div className="container-x">
          <Reveal
            group
            stagger="fast"
            as="ul"
            className="grid grid-cols-2 gap-3 sm:grid-cols-4 lg:grid-cols-7"
          >
            {HARDWARE.map((c) => (
              <li key={c.id}>
                <a
                  href={`#${c.id}`}
                  className="group flex h-full flex-col rounded-[24px] border border-ink/8 bg-white p-3 transition-colors hover:border-ink/25"
                >
                  <span className="relative block aspect-square">
                    <Image
                      src={c.devices[0].img}
                      alt=""
                      fill
                      sizes="160px"
                      className="object-contain p-1 transition-transform duration-700 group-hover:scale-[1.05]"
                    />
                  </span>
                  <span className="font-display mt-2 px-1 text-[14.5px] font-semibold leading-snug tracking-[-0.01em] text-ink">
                    {c.name}
                  </span>
                  <span className="mt-1 px-1 pb-1 text-[12.5px] tabular-nums text-muted">
                    {c.devices.length} {c.devices.length === 1 ? "model" : "models"}
                  </span>
                </a>
              </li>
            ))}
          </Reveal>
        </div>
      </section>

      {/* jump to a category; stays under the navbar while the list scrolls */}
      <nav
        aria-label="Hardware categories"
        className="sticky top-[72px] z-30 border-y border-ink/8 bg-canvas/85 backdrop-blur-xl"
      >
        <ul className="container-x flex gap-2 overflow-x-auto py-3 [scrollbar-width:none]">
          {HARDWARE.map((c) => (
            <li key={c.id} className="shrink-0">
              <a
                href={`#${c.id}`}
                className="block rounded-full border border-ink/10 bg-white px-4 py-2 text-[14px] font-medium text-ink/80 transition-colors hover:border-ink/30 hover:text-ink"
              >
                {c.name}
              </a>
            </li>
          ))}
        </ul>
      </nav>

      <div className="bg-canvas">
        {HARDWARE.map((c) => (
          <section
            key={c.id}
            id={c.id}
            className="scroll-mt-[140px] border-b border-ink/6 py-16 last:border-b-0 lg:py-24"
          >
            <div className="container-x">
              <Heading title={`${c.name}.`} muted={c.text} />
              <Reveal
                group
                stagger="fast"
                as="ul"
                className="mt-10 grid gap-5 sm:grid-cols-2 lg:mt-12 lg:grid-cols-3"
              >
                {c.devices.map((d) => (
                  <li key={d.name}>
                    <DeviceCard d={d} />
                  </li>
                ))}
              </Reveal>
            </div>
          </section>
        ))}
      </div>

      <CtaPanel
        title="Not sure what you need?"
        text="Tell us your site layout and service style and we'll put together the right hardware list — tills, printers and all."
        primary={{ href: "/contact?topic=hardware", label: "Get in touch" }}
        secondary={{
          href: "/services#hardware-setup",
          label: "Hardware & printer setup",
        }}
      />
    </>
  );
}
