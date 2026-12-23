import type { Metadata } from "next";
import Link from "next/link";
import { Reveal } from "@/components/ui/Reveal";
import { PageHero } from "@/components/site/PageHero";
import { ArrowRight, CtaPanel, Tablet } from "@/components/site/blocks";
import { Flow, SafetyPhone, Stage } from "@/components/site/visuals";
import { OrderingPhone } from "@/components/site/ProductDiagram";
import {
  AdminScreen,
  TillScreen,
} from "@/components/v2/sections/ProductScreens";
import { STORY } from "@/lib/site";

export const metadata: Metadata = {
  title: "How it fits together | ShopCube",
  description: STORY.intro,
};

/** The screen each stop of the order is seen on, and the page that covers it in full. */
const STOPS: Record<string, { screen: React.ReactNode; href: string; more: string }> = {
  till: {
    screen: (
      <Tablet label="ShopCube POS till with menu categories and an open order">
        <TillScreen />
      </Tablet>
    ),
    href: "/products/pos",
    more: "More on the POS",
  },
  phone: {
    screen: (
      <Stage className="min-h-[420px]">
        <OrderingPhone />
      </Stage>
    ),
    href: "/products/website",
    more: "More on the ordering site",
  },
  dashboard: {
    screen: (
      <Tablet label="ShopCube admin dashboard with revenue, orders, customers and staff">
        <AdminScreen />
      </Tablet>
    ),
    href: "/services",
    more: "Everything in the platform",
  },
  safety: {
    screen: (
      <Stage dark className="min-h-[420px]">
        <SafetyPhone />
      </Stage>
    ),
    href: "/tempcheck",
    more: "More on Food & Safety",
  },
};

export default function StoryPage() {
  return (
    <>
      <PageHero
        title={STORY.title}
        muted={STORY.muted}
        lede={STORY.intro}
      />

      {/* the whole loop at a glance */}
      <section className="bg-canvas pb-20 lg:pb-28">
        <div className="container-x">
          <Flow
            steps={[
              { icon: "pos", label: "Till or phone", note: "Where the order starts" },
              { icon: "chef", label: "Kitchen", note: "Where it lands, in one queue" },
              { icon: "dashboard", label: "Dashboard", note: "Where it rolls up" },
            ]}
          />
        </div>
      </section>

      {/* one stop after another down a single line */}
      <section className="bg-white py-20 lg:py-28">
        <div className="container-x">
          <ol className="relative">
            <span
              className="absolute bottom-0 left-[22px] top-0 w-[3px] -translate-x-1/2 rounded-full bg-ink/8 lg:left-1/2"
              aria-hidden
            />
            {STORY.steps.map((s, i) => {
              const stop = STOPS[s.id];
              const flip = i % 2 === 1;
              return (
                <li
                  key={s.id}
                  className="relative grid gap-8 pb-20 pl-16 last:pb-0 lg:grid-cols-2 lg:items-center lg:gap-28 lg:pb-32 lg:pl-0"
                >
                  <span
                    className="font-display absolute left-[22px] top-0 z-[1] grid h-[46px] w-[46px] -translate-x-1/2 place-items-center rounded-full text-[16px] font-semibold tabular-nums ring-[8px] ring-white lg:left-1/2 lg:top-1/2 lg:-translate-y-1/2"
                    style={{
                      background: "var(--step, var(--orange))",
                      color: "var(--on-step, var(--on-accent))",
                    }}
                  >
                    {i + 1}
                  </span>
                  <Reveal className={flip ? "lg:order-2" : ""}>
                    <p className="text-[14px] font-medium text-ink/50">{s.label}</p>
                    <h2 className="font-display heading-tight mt-2 text-balance text-[30px] font-semibold text-ink sm:text-[38px]">
                      {s.title}
                    </h2>
                    <p className="mt-4 max-w-[480px] text-pretty text-[16px] leading-relaxed text-muted">
                      {s.text}
                    </p>
                    <Link
                      href={stop.href}
                      className="group mt-6 inline-flex items-center gap-2 text-[15px] font-medium text-ink transition-colors hover:text-orange"
                    >
                      {stop.more} <ArrowRight size={15} />
                    </Link>
                  </Reveal>
                  <Reveal delay={100}>{stop.screen}</Reveal>
                </li>
              );
            })}
          </ol>
        </div>
      </section>

      <div className="bg-canvas pt-20 lg:pt-28">
        <CtaPanel
          title={STORY.cta.title}
          text={STORY.cta.text}
          primary={{ href: "/contact", label: "Get a demo" }}
        />
      </div>
    </>
  );
}
