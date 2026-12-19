import type { Metadata } from "next";
import Link from "next/link";
import { Reveal } from "@/components/ui/Reveal";
import { PageHero } from "@/components/site/PageHero";
import { CtaPanel, Heading } from "@/components/site/blocks";
import { HOWTO, HOWTO_INTRO, type Tutorial } from "@/lib/site";

export const metadata: Metadata = {
  title: "How-to Videos | ShopCube",
  description: HOWTO_INTRO,
};

/**
 * One walkthrough. shopcube.co.uk lists every one as "Coming soon", so a card only
 * gets a player when its `video` is set; until then it says so plainly, with no fake play button.
 */
function TutorialCard({ t }: { t: Tutorial }) {
  return (
    <article className="flex h-full flex-col rounded-[24px] border border-ink/8 bg-white p-6">
      {t.video ? (
        <div className="relative -mx-2 -mt-2 mb-5 aspect-video overflow-hidden rounded-[18px] bg-ink">
          <iframe
            src={t.video}
            title={t.title}
            allow="encrypted-media; picture-in-picture; fullscreen"
            loading="lazy"
            className="absolute inset-0 h-full w-full"
          />
        </div>
      ) : (
        <span className="mb-5 inline-flex w-fit items-center gap-2 rounded-full bg-surface px-3 py-1.5 text-[12.5px] font-medium text-ink/65">
          <span className="h-1.5 w-1.5 rounded-full bg-ink/35" aria-hidden />
          Video coming soon
        </span>
      )}
      <h3 className="font-display text-[19px] font-semibold tracking-[-0.02em] text-ink">
        {t.title}
      </h3>
      <p className="mt-2 text-pretty text-[14.5px] leading-relaxed text-muted">
        {t.text}
      </p>
    </article>
  );
}

export default function HowToPage() {
  const total = HOWTO.reduce((n, c) => n + c.items.length, 0);

  return (
    <>
      <PageHero
        title="Short videos"
        muted="for everyday tasks."
        lede={HOWTO_INTRO}
        actions={
          <>
            <Link href="/contact" data-magnetic className="btn btn-primary">
              Ask our team
            </Link>
            <Link href="/services#support" className="btn btn-secondary">
              Ongoing support
            </Link>
          </>
        }
      />

      <nav
        aria-label="Tutorial categories"
        className="sticky top-[72px] z-30 border-y border-ink/8 bg-canvas/85 backdrop-blur-xl"
      >
        <ul className="container-x flex gap-2 overflow-x-auto py-3 [scrollbar-width:none]">
          {HOWTO.map((c) => (
            <li key={c.id} className="shrink-0">
              <a
                href={`#${c.id}`}
                className="flex items-center gap-2 rounded-full border border-ink/10 bg-white px-4 py-2 text-[14px] font-medium text-ink/80 transition-colors hover:border-ink/30 hover:text-ink"
              >
                {c.name}
                <span className="text-[12.5px] tabular-nums text-ink/45">
                  {c.items.length}
                </span>
              </a>
            </li>
          ))}
        </ul>
      </nav>

      <div className="bg-canvas">
        <div className="container-x pt-14 lg:pt-16">
          <Reveal className="flex flex-col gap-2 rounded-[24px] bg-surface px-6 py-5 text-[15px] leading-relaxed text-ink/80 sm:flex-row sm:items-center sm:justify-between sm:gap-6">
            <p>
              {total} walkthroughs are on the way. New videos are added as they
              go live — until then, our team can talk you through any of these.
            </p>
            <Link
              href="/contact"
              className="shrink-0 font-medium text-ink underline decoration-ink/25 underline-offset-4 hover:decoration-ink"
            >
              Get help now
            </Link>
          </Reveal>
        </div>
        {HOWTO.map((c) => (
          <section
            key={c.id}
            id={c.id}
            className="scroll-mt-[140px] border-b border-ink/6 py-14 last:border-b-0 lg:py-20"
          >
            <div className="container-x">
              <Heading title={`${c.name}.`} />
              <Reveal
                group
                stagger="fast"
                as="ul"
                className="mt-8 grid gap-4 sm:grid-cols-2 lg:mt-10 lg:grid-cols-3"
              >
                {c.items.map((t) => (
                  <li key={t.title}>
                    <TutorialCard t={t} />
                  </li>
                ))}
              </Reveal>
            </div>
          </section>
        ))}
      </div>

      <CtaPanel
        title="Stuck on something?"
        muted="We'll walk you through it."
        text="Our team helps with setup, menus, printers and everything in between."
        secondary={{ href: "/services#support", label: "About our support" }}
      />
    </>
  );
}
