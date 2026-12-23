import type { Metadata } from "next";
import Link from "next/link";
import { Reveal } from "@/components/ui/Reveal";
import { PageHero } from "@/components/site/PageHero";
import { CtaPanel, Heading, Icon } from "@/components/site/blocks";
import {
  Flow,
  IconCard,
  SafetyPhone,
  Stage,
  TEMPS,
  TONES,
  TempRow,
  Tick,
} from "@/components/site/visuals";
import { FOOD_SAFETY } from "@/lib/site";

export const metadata: Metadata = {
  title: "Food & Safety | ShopCube",
  description: FOOD_SAFETY.intro,
};

/** A small status label: what is live now, and what is still being built. */
function Status({ children, live = false }: { children: React.ReactNode; live?: boolean }) {
  return (
    <span
      className={`mb-6 inline-flex items-center gap-2 rounded-full px-3.5 py-1.5 text-[13px] font-medium ${live ? "bg-surface text-ink" : "bg-white/10 text-white"}`}
    >
      <span
        className="h-2 w-2 rounded-full"
        style={{ background: live ? "#1faa59" : "var(--orange)" }}
        aria-hidden
      />
      {children}
    </span>
  );
}

/* --------------------------------------------- one small picture per feature */

function ChecksPicture() {
  const checks = [
    ["Opening checks", true],
    ["Closing checks", true],
    ["Monthly checks", false],
  ] as const;
  return (
    <div className="space-y-2">
      {checks.map(([label, done]) => (
        <div key={label} className="flex items-center gap-3 rounded-[14px] bg-surface px-3.5 py-3 text-[13.5px] font-medium text-ink">
          {done ? <Tick size={20} /> : <span className="h-5 w-5 rounded-full ring-[1.5px] ring-inset ring-ink/25" aria-hidden />}
          {label}
          <span className="ml-auto text-[12px] font-normal text-ink/50">{done ? "Done" : "Due"}</span>
        </div>
      ))}
      <div className="flex gap-2 pt-1">
        {["Cooling", "Hot-hold"].map((r) => (
          <span key={r} className="inline-flex items-center gap-1.5 rounded-full px-3 py-1.5 text-[12px] font-medium" style={{ background: "var(--app-accent-soft)", color: "var(--app-accent-text)" }}>
            <Icon name="bell" size={13} /> {r} reminder
          </span>
        ))}
      </div>
    </div>
  );
}

function SitesPicture() {
  const node = "rounded-[12px] px-3 py-2 text-center text-[12.5px] font-medium";
  return (
    <div>
      <div className={`${node} mx-auto w-fit text-white`} style={{ background: "var(--app-main)" }}>
        Super admin
      </div>
      <svg viewBox="0 0 240 34" className="mx-auto block h-[34px] w-[240px] max-w-full" fill="none" aria-hidden>
        <path d="M120 0v14M60 34V14h120v20" stroke="color-mix(in srgb, var(--ink) 25%, transparent)" strokeWidth="1.5" />
      </svg>
      <div className="grid grid-cols-2 gap-3">
        {["Site A", "Site B"].map((site) => (
          <div key={site} className="rounded-[16px] bg-surface p-3">
            <div className={`${node} bg-white text-ink ring-1 ring-ink/8`}>Site admin</div>
            <p className="mt-2.5 flex items-center justify-center gap-1.5 text-[12px] text-ink/60">
              <Icon name="store" size={14} /> {site}
            </p>
            <p className="mt-1 text-center text-[11px] text-ink/45">Own schedules &amp; checks</p>
          </div>
        ))}
      </div>
    </div>
  );
}

function ReportsPicture() {
  const days = ["M", "T", "W", "T", "F", "S", "S"];
  return (
    <div>
      <div className="grid grid-cols-7 gap-1.5">
        {days.map((d, i) => (
          <span
            key={i}
            className="font-display grid aspect-square place-items-center rounded-[10px] text-[13px] font-semibold"
            style={i === 3 ? { background: "var(--step, var(--orange))", color: "var(--on-step, var(--on-accent))" } : { background: "var(--surface)", color: "color-mix(in srgb, var(--ink) 60%, transparent)" }}
          >
            {d}
          </span>
        ))}
      </div>
      <ul className="mt-3 space-y-2">
        {["Temperatures", "Daily checks", "Cleaning"].map((l) => (
          <li key={l} className="flex items-center gap-3 rounded-[12px] bg-surface px-3.5 py-2.5 text-[13px] font-medium text-ink">
            <Tick size={16} /> {l}
            <span className="ml-auto text-[12px] font-normal text-ink/50">Logged</span>
          </li>
        ))}
      </ul>
    </div>
  );
}

function TemperaturePicture() {
  return (
    <div className="space-y-2">
      {TEMPS.map((t) => (
        <TempRow key={t.label} t={t} />
      ))}
    </div>
  );
}

const PICTURES: Record<string, () => React.ReactNode> = {
  temperature: TemperaturePicture,
  checks: ChecksPicture,
  sites: SitesPicture,
  reports: ReportsPicture,
};

export default function FoodSafetyPage() {
  return (
    <>
      <PageHero
        title={FOOD_SAFETY.title}
        muted={FOOD_SAFETY.muted}
        lede={FOOD_SAFETY.intro}
        actions={
          <>
            <Link href="/contact" data-magnetic className="btn btn-primary">
              Get a demo
            </Link>
            <a href="#today" className="btn btn-secondary">
              See what it does
            </a>
          </>
        }
        visual={
          <Reveal>
            <Stage dark className="min-h-[440px]">
              <SafetyPhone />
            </Stage>
          </Reveal>
        }
      />

      {/* paper out, a few taps in */}
      <section className="bg-canvas pb-20 lg:pb-28">
        <div className="container-x">
          <Flow
            steps={[
              { icon: "phone", label: "Log it", note: "A few taps on a phone or tablet" },
              { icon: "food-safety", label: "Check it", note: "Against the parameters you set" },
              { icon: "document", label: "Show it", note: "Any date, ready for an inspector" },
            ]}
          />
        </div>
      </section>

      <section id="today" className="scroll-mt-24 bg-white py-20 lg:py-28">
        <div className="container-x">
          <Status live>Available today</Status>
          <Heading title="Everything you need" muted="for day-to-day checks." />
          <Reveal group as="ul" className="mt-12 grid gap-4 md:grid-cols-2 lg:mt-14">
            {FOOD_SAFETY.today.map((f) => {
              const Picture = PICTURES[f.id];
              return (
                <li key={f.id} className="grid gap-6 rounded-[32px] border border-ink/8 bg-white p-6 sm:grid-cols-[minmax(0,1fr)_minmax(0,1.1fr)] sm:items-center sm:p-8">
                  <div>
                    <h3 className="font-display text-[22px] font-semibold leading-snug tracking-[-0.02em] text-ink">{f.title}</h3>
                    <p className="mt-2.5 text-pretty text-[14.5px] leading-relaxed text-muted">{f.text}</p>
                  </div>
                  <div className="rounded-[22px] bg-canvas p-4 ring-1 ring-ink/6">
                    <Picture />
                  </div>
                </li>
              );
            })}
          </Reveal>
        </div>
      </section>

      <section className="bg-ink py-20 text-white lg:py-28">
        <div className="container-x">
          <Status>Building now</Status>
          <Heading dark title="Food & Safety Pro" muted="is on the way." lede={FOOD_SAFETY.proIntro} />
          <Reveal group stagger="fast" as="ul" className="mt-12 grid gap-4 sm:grid-cols-2 lg:mt-14 lg:grid-cols-3">
            {FOOD_SAFETY.pro.map((f, i) => (
              <IconCard key={f.title} dark icon={f.icon} title={f.title} text={f.text} tone={TONES[i % 2]} />
            ))}
          </Reveal>
        </div>
      </section>

      <div className="bg-canvas pt-20 lg:pt-28">
        <CtaPanel
          title={FOOD_SAFETY.cta.title}
          text={FOOD_SAFETY.cta.text}
          primary={{ href: "/contact", label: "Get a demo" }}
          secondary={{ href: "/partners/consultants", label: "For food safety consultants" }}
        />
      </div>
    </>
  );
}
