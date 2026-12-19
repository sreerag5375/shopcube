import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { Reveal } from "@/components/ui/Reveal";
import { PageHero } from "@/components/site/PageHero";
import { ConsultantForm } from "@/components/site/ConsultantForm";
import {
  ArrowUpRight,
  EmailLine,
  FormSection,
  Heading,
  IconTile,
  NextSteps,
} from "@/components/site/blocks";
import { CONSULTANT_GUIDE_URL, CONSULTANT_PAGE } from "@/lib/site";

export const metadata: Metadata = {
  title: "Become a Consultant Partner | ShopCube",
  description: CONSULTANT_PAGE.intro,
};

const COLLAB_ICONS = ["consultant", "food-safety", "marketing"];

export default function ConsultantsPage() {
  return (
    <>
      <PageHero
        back={{ href: "/partners", label: "Back to ShopCube Partner Network" }}
        title="Start a Consultant Profile"
        muted="with us today."
        lede={CONSULTANT_PAGE.intro}
        actions={
          <>
            <a
              href="#consultant-form"
              data-magnetic
              className="btn btn-primary"
            >
              Complete application
            </a>
            <EmailLine className="w-full pt-2 sm:w-auto sm:pl-3 sm:pt-0" />
          </>
        }
        visual={
          <Reveal>
            <div className="relative aspect-[4/3] overflow-hidden rounded-[28px] bg-surface">
              <Image
                src="/images/partner-consultant.jpg"
                alt="A hospitality consultant reviewing operations with a venue team"
                fill
                priority
                sizes="(min-width: 1024px) 520px, 92vw"
                className="object-cover"
              />
            </div>
          </Reveal>
        }
      />

      {/* who the track is for */}
      <section className="bg-white py-20 lg:py-28">
        <div className="container-x grid gap-12 lg:grid-cols-[minmax(0,0.9fr)_minmax(0,1.1fr)] lg:gap-16">
          <Heading
            title="Solo practitioners & agencies."
            lede={CONSULTANT_PAGE.solo}
          />
          <Reveal group as="ul" className="grid gap-3 sm:grid-cols-2">
            {CONSULTANT_PAGE.who.map((w) => (
              <li
                key={w}
                className="flex items-center gap-4 rounded-[20px] border border-ink/8 bg-white px-5 py-4 text-[15px] font-medium text-ink"
              >
                <span
                  className="h-2 w-2 shrink-0 rounded-full"
                  style={{ background: "var(--step, var(--orange))" }}
                  aria-hidden
                />
                {w}
              </li>
            ))}
          </Reveal>
        </div>
      </section>

      <section className="bg-white pb-20 lg:pb-28">
        <div className="container-x border-t border-ink/8 pt-20 lg:pt-28">
          <Heading
            title="How we collaborate."
            muted="A practical partnership built around real kitchen and shop-floor needs."
            lede="Practical operational guidance paired with real-time kitchen and store systems."
          />
          <Reveal
            group
            as="ul"
            className="mt-12 grid gap-4 md:grid-cols-3 lg:mt-14"
          >
            {CONSULTANT_PAGE.collaborate.map((c, i) => (
              <li
                key={c.title}
                className="rounded-[28px] border border-ink/8 bg-white p-7 lg:p-8"
              >
                <IconTile
                  name={COLLAB_ICONS[i]}
                  tone={(["main", "accent", "dark"] as const)[i]}
                />
                <h3 className="font-display mt-6 text-[20px] font-semibold tracking-[-0.02em] text-ink">
                  {c.title}
                </h3>
                <p className="mt-2 text-pretty text-[15px] leading-relaxed text-muted">
                  {c.text}
                </p>
              </li>
            ))}
          </Reveal>
        </div>
      </section>

      <FormSection
        id="consultant-form"
        title="Consultant Registration"
        aside={
          <>
            <NextSteps
              title="What happens after you apply"
              items={CONSULTANT_PAGE.after}
            />
            <Reveal className="rounded-[28px] bg-ink p-7 text-white">
              <p className="text-[13px] font-medium text-white/55">
                Featured guide
              </p>
              <h3 className="font-display mt-2 text-[20px] font-semibold tracking-[-0.02em]">
                {CONSULTANT_PAGE.guide.title}
              </h3>
              <p className="mt-3 text-pretty text-[14.5px] leading-relaxed text-white/65">
                {CONSULTANT_PAGE.guide.text}
              </p>
              <a
                href={CONSULTANT_GUIDE_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="btn btn-white btn-sm mt-6"
                  aria-label="Read the full guide (opens shopcube.co.uk in a new tab)"
              >
                Read the full guide <ArrowUpRight size={14} />
              </a>
            </Reveal>
            <Reveal className="rounded-[28px] bg-white p-7 ring-1 ring-ink/8">
              <h3 className="font-display text-[19px] font-semibold tracking-[-0.02em] text-ink">
                Direct contact
              </h3>
              <p className="mt-2 text-pretty text-[14.5px] leading-relaxed text-muted">
                Prefer to introduce your practice or agency by email first?
                Contact our team directly.
              </p>
              <EmailLine lead="Email" className="mt-4" />
              <p className="mt-5 border-t border-ink/8 pt-5 text-[14.5px] text-muted">
                A wholesale food supplier?{" "}
                <Link
                  href="/partners/vendors"
                  className="font-medium text-ink underline decoration-ink/25 underline-offset-4 hover:decoration-ink"
                >
                  Apply as a Vendor / Supplier
                </Link>
              </p>
            </Reveal>
          </>
        }
      >
        <ConsultantForm />
      </FormSection>
    </>
  );
}
