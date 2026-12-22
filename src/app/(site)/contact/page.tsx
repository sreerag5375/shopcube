import type { Metadata } from "next";
import Link from "next/link";
import { Suspense } from "react";
import { Reveal } from "@/components/ui/Reveal";
import { ContactForm } from "@/components/site/ContactForm";
import { EmailLine } from "@/components/site/blocks";
import { SHOW_PRICING } from "@/lib/site";

export const metadata: Metadata = {
  title: "Contact Us | ShopCube",
  description:
    "Tell us a little about your business and what you need. We'll help you find the right fit and arrange a friendly, no-pressure demo.",
};

/** Shown while the form reads the page's address for a hardware quote. */
function FormSkeleton() {
  return (
    <div className="space-y-5" aria-hidden>
      {[48, 48, 150].map((h, i) => (
        <div key={i}>
          <div className="mb-2 h-4 w-28 rounded bg-ink/6" />
          <div
            className="animate-pulse rounded-[14px] bg-ink/5"
            style={{ height: h }}
          />
        </div>
      ))}
      <div className="h-12 w-40 rounded-full bg-ink/6" />
    </div>
  );
}

export default function ContactPage() {
  return (
    <section className="relative isolate overflow-clip bg-canvas pb-20 pt-[128px] sm:pt-[148px] lg:pb-28 lg:pt-[168px]">

      <div className="container-x relative grid gap-12 lg:grid-cols-[minmax(0,1fr)_minmax(0,1fr)] lg:gap-16">
        <Reveal className="lg:pt-4">
          <h1 className="font-display heading-tight text-balance text-[34px] font-semibold text-ink sm:text-[44px] lg:text-[50px]">
            Looking for a smarter EPOS system, online ordering solution or
            simpler food safety management?
            <span className="text-ink/45">
              {" "}
              We&apos;d love to hear from you.
            </span>
          </h1>
          <p className="mt-6 max-w-[540px] text-pretty text-[16px] leading-relaxed text-muted lg:text-[18px]">
            Tell us a little about your business and what you need. We&apos;ll
            help you find the right fit and arrange a friendly, no-pressure
            demo.
          </p>

          <div className="mt-10 max-w-[540px] space-y-4 border-t border-ink/10 pt-8">
            <EmailLine />
            <p className="text-[15px] text-muted">
              Not sure where to start?{" "}
              {SHOW_PRICING && (
                <>
                  <Link
                    href="/#pricing"
                    className="font-medium text-ink underline decoration-ink/25 underline-offset-4 hover:decoration-ink"
                  >
                    Check pricing
                  </Link>{" "}
                  or{" "}
                </>
              )}
              <Link
                href="/services#setup"
                className="font-medium text-ink underline decoration-ink/25 underline-offset-4 hover:decoration-ink"
              >
                {SHOW_PRICING ? "see" : "See"} what&apos;s included with setup
              </Link>
              .
            </p>
            <p className="text-[15px] text-muted">
              Joining as a partner?{" "}
              <Link
                href="/partners"
                className="font-medium text-ink underline decoration-ink/25 underline-offset-4 hover:decoration-ink"
              >
                Apply through the Partner Network
              </Link>
              .
            </p>
          </div>
        </Reveal>

        <Reveal
          delay={120}
          className="rounded-[32px] border border-ink/8 bg-white p-6 shadow-[0_40px_80px_-50px_rgba(20,14,40,.45)] sm:p-10"
        >
          <h2 className="font-display text-[24px] font-semibold tracking-[-0.02em] text-ink sm:text-[28px]">
            Let&apos;s make running your business a little easier.
          </h2>
          <p className="mt-3 text-pretty text-[15px] leading-relaxed text-muted">
            Include your business name, number of sites, and what you&apos;re
            currently using — it helps us give you a useful answer, faster.
          </p>
          <div className="mt-8">
            <Suspense fallback={<FormSkeleton />}>
              <ContactForm />
            </Suspense>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
