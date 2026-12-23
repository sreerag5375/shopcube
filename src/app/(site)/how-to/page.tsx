import type { Metadata } from "next";
import Link from "next/link";
import { Reveal } from "@/components/ui/Reveal";
import { PageHero } from "@/components/site/PageHero";
import { CtaPanel, IconTile } from "@/components/site/blocks";
import { TONES } from "@/components/site/visuals";
import { HOWTO, HOWTO_INTRO, type Tutorial } from "@/lib/site";

export const metadata: Metadata = {
  title: "How-to Videos | ShopCube",
  description: HOWTO_INTRO,
};

const CATEGORY_ICONS: Record<string, string> = {
  "getting-started": "play",
  "store-settings": "sliders",
  "menu-management": "menu-setup",
  "orders-service": "bag",
  reporting: "admin",
};

/**
 * One walkthrough as a row. shopcube.co.uk lists every one as "Coming soon", so a row
 * only gets a player when its `video` is set; until then it says so plainly, with no fake play button.
 */
function TutorialRow({ t, n }: { t: Tutorial; n: number }) {
  return (
    <li className="py-5 first:pt-0 last:pb-0">
      <div className="flex items-start gap-4">
        <span className="font-display mt-0.5 w-7 shrink-0 text-[14px] font-semibold tabular-nums text-ink/35">
          {String(n).padStart(2, "0")}
        </span>
        <div className="min-w-0 flex-1">
          <h3 className="font-display text-[17.5px] font-semibold leading-snug tracking-[-0.015em] text-ink">
            {t.title}
          </h3>
          <p className="mt-1 text-pretty text-[14px] leading-relaxed text-muted">
            {t.text}
          </p>
        </div>
        {!t.video && (
          <span className="mt-0.5 hidden shrink-0 rounded-full bg-surface px-3 py-1.5 text-[12.5px] font-medium text-ink/60 sm:block">
            Coming soon
          </span>
        )}
      </div>
      {t.video && (
        <div className="relative ml-11 mt-4 aspect-video overflow-hidden rounded-[18px] bg-ink">
          <iframe
            src={t.video}
            title={t.title}
            allow="encrypted-media; picture-in-picture; fullscreen"
            loading="lazy"
            className="absolute inset-0 h-full w-full"
          />
        </div>
      )}
    </li>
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
        {HOWTO.map((c, i) => (
          <section
            key={c.id}
            id={c.id}
            className="scroll-mt-[140px] border-b border-ink/6 py-14 last:border-b-0 lg:py-20"
          >
            <div className="container-x grid gap-8 lg:grid-cols-[minmax(0,0.42fr)_minmax(0,1fr)] lg:gap-16">
              <Reveal className="lg:sticky lg:top-[156px] lg:self-start">
                <IconTile name={CATEGORY_ICONS[c.id]} tone={TONES[i % 3]} size="lg" />
                <h2 className="font-display heading-tight mt-6 text-[30px] font-semibold text-ink sm:text-[36px]">
                  {c.name}
                </h2>
                <p className="mt-2 text-[15px] tabular-nums text-muted">
                  {c.items.length} {c.items.length === 1 ? "walkthrough" : "walkthroughs"}
                </p>
              </Reveal>
              <Reveal className="rounded-[32px] border border-ink/8 bg-white p-6 sm:p-8">
                <ol className="divide-y divide-ink/8">
                  {c.items.map((t, j) => (
                    <TutorialRow key={t.title} t={t} n={j + 1} />
                  ))}
                </ol>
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
