"use client";

import Link from "next/link";
import { useRef } from "react";
import { useLineReveal } from "@/components/motion/useLineReveal";

/**
 * The top of an inner page, in the landing page's language: a large Bricolage title
 * whose second half is muted, a lede, buttons, and an optional visual on the right.
 * The title rises line by line on load, like the landing page's hero.
 */
export function PageHero({
  title,
  muted,
  lede,
  actions,
  visual,
  back,
}: {
  title: React.ReactNode;
  muted?: React.ReactNode;
  lede?: React.ReactNode;
  actions?: React.ReactNode;
  visual?: React.ReactNode;
  back?: { href: string; label: string };
}) {
  const heading = useRef<HTMLHeadingElement>(null);
  const follow = useRef<HTMLDivElement>(null);
  useLineReveal(heading, { onLoad: true, delay: 0.15, follow });

  return (
    <section className="relative isolate overflow-clip bg-canvas pb-16 pt-[128px] sm:pt-[148px] lg:pb-24 lg:pt-[176px]">

      <div
        className={`container-x relative grid items-center gap-12 lg:gap-16 ${visual ? "lg:grid-cols-[minmax(0,1.05fr)_minmax(0,0.95fr)]" : ""}`}
      >
        <div>
          {back && (
            <Link
              href={back.href}
              className="mb-7 inline-flex items-center gap-2 text-[14px] font-medium text-ink/65 transition-colors hover:text-ink"
            >
              <svg
                width="15"
                height="15"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
                strokeLinecap="round"
                strokeLinejoin="round"
                aria-hidden
              >
                <path d="M19 12H5M11 6l-6 6 6 6" />
              </svg>
              {back.label}
            </Link>
          )}
          <h1
            ref={heading}
            data-split
            className={`font-display heading-tight font-semibold text-ink ${
              visual
                ? "max-w-[620px] text-[38px] sm:text-[50px] lg:text-[58px]"
                : "max-w-[900px] text-[40px] sm:text-[54px] lg:text-[66px]"
            }`}
          >
            {title}
            {muted && <span className="text-ink/45"> {muted}</span>}
          </h1>
          <div ref={follow} data-split-follow>
            {lede && (
              <p className="mt-6 max-w-[600px] text-pretty text-[16px] leading-relaxed text-muted lg:text-[18px]">
                {lede}
              </p>
            )}
            {actions && (
              <div className="mt-9 flex flex-wrap items-center gap-3">
                {actions}
              </div>
            )}
          </div>
        </div>
        {visual && <div className="relative">{visual}</div>}
      </div>
    </section>
  );
}
