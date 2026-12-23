import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { Reveal } from "@/components/ui/Reveal";
import { PageHero } from "@/components/site/PageHero";
import { VendorForm } from "@/components/site/VendorForm";
import {
  ArrowRight,
  EmailLine,
  FormSection,
  Heading,
  Icon,
  IconTile,
  NextSteps,
} from "@/components/site/blocks";
import { TONES } from "@/components/site/visuals";
import { VENDOR_PAGE } from "@/lib/site";

export const metadata: Metadata = {
  title: "Become a Vendor & Supplier Partner | ShopCube",
  description: VENDOR_PAGE.intro,
};

const CATEGORY_ICONS = ["sack", "leaf", "cup", "box"];
const GLANCE_ICONS = ["sack", "leaf", "store", "shield"];

export default function VendorsPage() {
  return (
    <>
      <PageHero
        back={{ href: "/partners", label: "Back to ShopCube Partner Network" }}
        title="Start a Vendor Profile"
        muted="with us today."
        lede={
          <>
            {VENDOR_PAGE.intro}
            <span className="mt-4 block text-[15px] font-medium text-ink/80">
              {VENDOR_PAGE.note}
            </span>
          </>
        }
        actions={
          <>
            <a href="#vendor-form" data-magnetic className="btn btn-primary">
              Apply as a Supplier
            </a>
            <EmailLine className="w-full pt-2 sm:w-auto sm:pl-3 sm:pt-0" />
          </>
        }
        visual={
          <Reveal className="overflow-hidden rounded-[28px] bg-white ring-1 ring-ink/8">
            <div className="relative aspect-[3/2] bg-surface">
              <Image
                src="/images/partner-vendor.jpg"
                alt="Wholesale food stock ready for delivery to restaurant kitchens"
                fill
                priority
                sizes="(min-width: 1024px) 520px, 92vw"
                className="object-cover"
              />
            </div>
            <div className="p-6 sm:p-7">
              <p className="font-display text-[17px] font-semibold tracking-[-0.01em] text-ink">
                Wholesale food & grocery supply, direct to kitchens
              </p>
              <dl className="mt-5 grid gap-x-6 gap-y-4 sm:grid-cols-2">
                {VENDOR_PAGE.glance.map((g, i) => (
                  <div key={g.label}>
                    <dt className="flex items-center gap-2 text-[13px] font-medium text-muted">
                      <span style={{ color: "var(--app-main)" }}>
                        <Icon name={GLANCE_ICONS[i]} size={16} />
                      </span>
                      {g.label}
                    </dt>
                    <dd className="mt-0.5 text-[14.5px] leading-snug text-ink">
                      {g.text}
                    </dd>
                  </div>
                ))}
              </dl>
            </div>
          </Reveal>
        }
      />

      <section className="bg-white py-20 lg:py-28">
        <div className="container-x">
          <Heading
            title="Who can join as a supplier."
            muted="Sell wholesale rice, ingredients and grocery stock straight to restaurants."
            lede={VENDOR_PAGE.whoText}
          />
          <Reveal
            group
            as="ul"
            className="mt-12 grid gap-4 sm:grid-cols-2 lg:mt-14 lg:grid-cols-4"
          >
            {VENDOR_PAGE.categories.map((c, i) => (
              <li
                key={c.title}
                className="flex flex-col rounded-[28px] border border-ink/8 bg-white p-7"
              >
                <IconTile name={CATEGORY_ICONS[i]} tone={TONES[i % 3]} size="lg" />
                <h3 className="font-display mt-6 text-[20px] font-semibold tracking-[-0.02em] text-ink">
                  {c.title}
                </h3>
                <p className="mt-3 text-pretty text-[14.5px] leading-relaxed text-muted">
                  {c.text}
                </p>
              </li>
            ))}
          </Reveal>
        </div>
      </section>

      <FormSection
        id="vendor-form"
        title="Vendor / Supplier Registration"
        note="For wholesale grocery & food suppliers. Fields marked * are required."
        aside={
          <>
            <NextSteps
              title="Supplier onboarding flow"
              items={VENDOR_PAGE.flow}
            />
            <Reveal className="rounded-[28px] bg-white p-7 ring-1 ring-ink/8">
              <h3 className="font-display text-[19px] font-semibold tracking-[-0.02em] text-ink">
                Direct supplier enquiries
              </h3>
              <p className="mt-2 text-pretty text-[14.5px] leading-relaxed text-muted">
                Want to send a wholesale product catalogue, price list, or
                delivery area map directly? Email our team.
              </p>
              <EmailLine lead="Email" className="mt-4" />
            </Reveal>
            <Reveal>
              <Link
                href="/partners/consultants"
                className="group flex items-center justify-between gap-4 rounded-[28px] bg-ink p-7 text-white transition-transform duration-500 hover:-translate-y-0.5"
              >
                <span>
                  <span className="block text-[14px] text-white/60">
                    Looking to register as a consultant instead?
                  </span>
                  <span className="font-display mt-1 block text-[18px] font-semibold tracking-[-0.01em]">
                    Apply as a Consultant Partner
                  </span>
                </span>
                <ArrowRight size={18} />
              </Link>
            </Reveal>
          </>
        }
      >
        <VendorForm />
      </FormSection>
    </>
  );
}
