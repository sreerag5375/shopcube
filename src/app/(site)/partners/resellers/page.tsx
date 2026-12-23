import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { Suspense } from "react";
import { Reveal } from "@/components/ui/Reveal";
import { PageHero } from "@/components/site/PageHero";
import { ContactForm } from "@/components/site/ContactForm";
import { ArrowRight, EmailLine, FormSection } from "@/components/site/blocks";
import { RESELLER_TRACK } from "@/lib/site";

export const metadata: Metadata = {
  title: "Become a Reseller | ShopCube",
  description: RESELLER_TRACK.text,
};

const OTHER_TRACKS = [
  { href: "/partners/consultants", lead: "Advise food businesses?", label: "Apply as a Consultant Partner" },
  { href: "/partners/vendors", lead: "Supply food or groceries?", label: "Apply as a Vendor / Supplier" },
];

/**
 * The reseller enquiry page. It says only what is agreed (no rates, benefits or terms)
 * and sends through ShopCube's contact form, with the message started as a reseller enquiry.
 */
export default function ResellersPage() {
  return (
    <>
      <PageHero
        back={{ href: "/partners", label: "Back to ShopCube Partner Network" }}
        title="Grow your business"
        muted="with ShopCube."
        lede={RESELLER_TRACK.text}
        actions={
          <>
            <a href="#reseller-form" data-magnetic className="btn btn-primary">
              {RESELLER_TRACK.cta}
            </a>
            <EmailLine className="w-full pt-2 sm:w-auto sm:pl-3 sm:pt-0" />
          </>
        }
        visual={
          <Reveal>
            <div className="relative aspect-[3/2] overflow-hidden rounded-[28px] bg-surface">
              <Image
                src={RESELLER_TRACK.img}
                alt="A ShopCube representative showing a till to a café owner at the counter"
                fill
                priority
                sizes="(min-width: 1024px) 520px, 92vw"
                className="object-cover"
              />
            </div>
          </Reveal>
        }
      />

      <FormSection
        id="reseller-form"
        title="Reseller enquiry"
        aside={
          <>
            <Reveal className="rounded-[28px] bg-white p-7 ring-1 ring-ink/8">
              <h3 className="font-display text-[19px] font-semibold tracking-[-0.02em] text-ink">
                Direct contact
              </h3>
              <p className="mt-2 text-pretty text-[14.5px] leading-relaxed text-muted">
                Prefer to introduce your company by email first? Contact our
                team directly.
              </p>
              <EmailLine lead="Email" className="mt-4" />
            </Reveal>
            {OTHER_TRACKS.map((t) => (
              <Reveal key={t.href}>
                <Link
                  href={t.href}
                  className="group flex items-center justify-between gap-4 rounded-[28px] bg-ink p-7 text-white transition-transform duration-500 hover:-translate-y-0.5"
                >
                  <span>
                    <span className="block text-[14px] text-white/60">{t.lead}</span>
                    <span className="font-display mt-1 block text-[18px] font-semibold tracking-[-0.01em]">
                      {t.label}
                    </span>
                  </span>
                  <ArrowRight size={18} />
                </Link>
              </Reveal>
            ))}
          </>
        }
      >
        <Suspense fallback={<div className="h-[420px] animate-pulse rounded-[14px] bg-ink/5" aria-hidden />}>
          <ContactForm topic="reseller" />
        </Suspense>
      </FormSection>
    </>
  );
}
