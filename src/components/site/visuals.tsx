import { Reveal } from "@/components/ui/Reveal";
import { Icon, IconTile } from "@/components/site/blocks";

/**
 * The inner pages say as much as they can with pictures: flows, timelines, big
 * figures and small drawn screens. These are the shared parts. They are plain
 * markup and CSS, coloured from the variant's tokens, and move only through the
 * page's reveal classes, so they render on the server and respect reduced motion.
 */

export type Tone = "main" | "accent" | "dark";
export const TONES: Tone[] = ["main", "accent", "dark"];

/** The warm-to-violet line the landing page uses to join things up. */
const LINE = "var(--fill-line, var(--orange))";

/* ------------------------------------------------------------------- flow */

export type FlowStep = { icon: string; label: string; note?: string };

/** An arrow between two steps: dashes that travel in the direction of the flow. */
function Connector({ dark, vertical }: { dark?: boolean; vertical?: boolean }) {
  const colour = dark ? "rgba(255,255,255,.4)" : "color-mix(in srgb, var(--ink) 35%, transparent)";
  return vertical ? (
    <svg width="12" height="28" viewBox="0 0 12 28" fill="none" aria-hidden className="shrink-0">
      <path d="M6 0v24" stroke={colour} strokeWidth="1.6" className="dash-flow" />
      <path d="m2 21 4 5 4-5" stroke={colour} strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  ) : (
    <svg width="44" height="12" viewBox="0 0 44 12" fill="none" aria-hidden className="shrink-0">
      <path d="M0 6h40" stroke={colour} strokeWidth="1.6" className="dash-flow" />
      <path d="m37 2 5 4-5 4" stroke={colour} strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}

/** Steps joined by travelling arrows: a row on wide screens, a column on phones. */
export function Flow({ steps, dark = false }: { steps: FlowStep[]; dark?: boolean }) {
  return (
    <Reveal group as="ul" className="flex flex-col items-center gap-3 lg:flex-row lg:items-stretch lg:gap-2">
      {steps.map((s, i) => (
        <li key={s.label} className="flex w-full flex-col items-center gap-3 lg:w-auto lg:flex-1 lg:flex-row lg:gap-2">
          <div
            className={`flex w-full flex-1 items-center gap-4 rounded-[24px] p-5 lg:h-full lg:flex-col lg:items-start lg:gap-5 lg:p-6 ${dark ? "bg-white/[.07]" : "border border-ink/8 bg-white"}`}
          >
            <IconTile name={s.icon} tone={TONES[i % 3]} />
            <div>
              <p className={`font-display text-[17px] font-semibold leading-snug tracking-[-0.01em] ${dark ? "text-white" : "text-ink"}`}>{s.label}</p>
              {s.note && <p className={`mt-1 text-[13.5px] leading-snug ${dark ? "text-white/60" : "text-muted"}`}>{s.note}</p>}
            </div>
          </div>
          {i < steps.length - 1 && (
            <>
              <span className="lg:hidden">
                <Connector dark={dark} vertical />
              </span>
              <span className="hidden lg:block">
                <Connector dark={dark} />
              </span>
            </>
          )}
        </li>
      ))}
    </Reveal>
  );
}

/** The same steps stacked down a line, for the side of a picture. */
export function FlowColumn({ steps }: { steps: FlowStep[] }) {
  return (
    <Reveal group as="ul" className="relative">
      {steps.map((s, i) => (
        <li key={s.label} className="relative flex gap-5 pb-8 last:pb-0">
          {i < steps.length - 1 && (
            <span className="absolute bottom-0 left-6 top-12 w-px -translate-x-1/2" style={{ background: "color-mix(in srgb, var(--ink) 14%, transparent)" }} aria-hidden />
          )}
          <IconTile name={s.icon} tone={TONES[i % 3]} />
          <div className="pt-0.5">
            <p className="text-[12.5px] font-medium tabular-nums text-ink/45">Step {i + 1}</p>
            <p className="font-display mt-0.5 text-[19px] font-semibold leading-snug tracking-[-0.015em] text-ink">{s.label}</p>
            {s.note && <p className="mt-1 text-[14.5px] leading-snug text-muted">{s.note}</p>}
          </div>
        </li>
      ))}
    </Reveal>
  );
}

/* --------------------------------------------------------------- timeline */

/** Numbered stops on one line that draws itself in: "what happens next" as a route. */
export function Journey({
  items,
  dark = false,
}: {
  items: { title: string; text: string }[];
  dark?: boolean;
}) {
  return (
    <Reveal className="relative">
      {/* the route: across the top on wide screens, down the left on phones */}
      <span className={`absolute left-[22px] top-0 h-full w-[3px] rounded-full md:left-0 md:top-[22px] md:h-[3px] md:w-full ${dark ? "bg-white/10" : "bg-ink/8"}`} aria-hidden />
      <span className="grow-y absolute left-[22px] top-0 h-full w-[3px] origin-top rounded-full md:hidden" style={{ background: LINE, transformOrigin: "top" }} aria-hidden />
      <span className="grow-x absolute left-0 top-[22px] hidden h-[3px] w-full rounded-full md:block" style={{ background: LINE }} aria-hidden />
      <ol className={`relative grid gap-10 md:gap-8 ${items.length === 4 ? "md:grid-cols-4" : "md:grid-cols-3"}`}>
        {items.map((s, i) => (
          <li key={s.title} className="relative flex gap-6 md:block">
            <span
              className="font-display relative z-[1] grid h-[46px] w-[46px] shrink-0 place-items-center rounded-full text-[16px] font-semibold tabular-nums ring-[6px]"
              style={
                {
                  background: "var(--step, var(--orange))",
                  color: "var(--on-step, var(--on-accent))",
                  "--tw-ring-color": dark ? "var(--ink)" : "var(--journey-bg, var(--canvas))",
                } as React.CSSProperties
              }
            >
              {i + 1}
            </span>
            <div className="md:mt-7 md:pr-4">
              <h3 className={`font-display text-[20px] font-semibold leading-snug tracking-[-0.02em] ${dark ? "text-white" : "text-ink"}`}>{s.title}</h3>
              <p className={`mt-2 text-pretty text-[14.5px] leading-relaxed ${dark ? "text-white/60" : "text-muted"}`}>{s.text}</p>
            </div>
          </li>
        ))}
      </ol>
    </Reveal>
  );
}

/* ---------------------------------------------------------------- figures */

/** One large figure with a short label: the page's number at a glance. */
export function Figure({
  value,
  label,
  dark = false,
  className = "",
}: {
  value: React.ReactNode;
  label: string;
  dark?: boolean;
  className?: string;
}) {
  return (
    <div className={className}>
      <p className={`font-display text-[44px] font-semibold leading-none tracking-[-0.04em] tabular-nums sm:text-[56px] ${dark ? "text-white" : "text-ink"}`}>{value}</p>
      <p className={`mt-3 max-w-[200px] text-[14px] leading-snug ${dark ? "text-white/60" : "text-muted"}`}>{label}</p>
    </div>
  );
}

/** A row of figures split by hairlines. */
export function Figures({ items, dark = false }: { items: { value: React.ReactNode; label: string }[]; dark?: boolean }) {
  return (
    <Reveal
      group
      as="ul"
      className={`grid grid-cols-2 gap-y-10 ${items.length === 4 ? "lg:grid-cols-4" : "lg:grid-cols-3"}`}
    >
      {items.map((f, i) => (
        <li key={f.label} className={`pr-6 ${i ? `lg:border-l lg:pl-8 ${dark ? "border-white/12" : "border-ink/10"}` : ""} ${i % 2 ? `border-l pl-6 ${dark ? "border-white/12" : "border-ink/10"}` : ""}`}>
          <Figure value={f.value} label={f.label} dark={dark} />
        </li>
      ))}
    </Reveal>
  );
}

/* ------------------------------------------------------------- icon tiles */

/** A short fact carried by its icon: title first, one quiet line under it. */
export function IconCard({
  icon,
  title,
  text,
  tone = "main",
  dark = false,
  id,
}: {
  icon: string;
  title: string;
  text?: string;
  tone?: Tone;
  dark?: boolean;
  id?: string;
}) {
  return (
    <li id={id} className={`flex h-full scroll-mt-28 flex-col rounded-[28px] p-6 lg:p-7 ${dark ? "bg-white/[.06]" : "border border-ink/8 bg-white"}`}>
      <IconTile name={icon} tone={tone} size="lg" />
      <h3 className={`font-display mt-6 text-[19px] font-semibold leading-snug tracking-[-0.02em] ${dark ? "text-white" : "text-ink"}`}>{title}</h3>
      {text && <p className={`mt-2 text-pretty text-[14.5px] leading-relaxed ${dark ? "text-white/60" : "text-muted"}`}>{text}</p>}
    </li>
  );
}

/** A label with its icon in a pill, for lists of who or what. */
export function IconChip({ icon, children, dark = false }: { icon: string; children: React.ReactNode; dark?: boolean }) {
  return (
    <span className={`inline-flex items-center gap-2.5 rounded-full py-2 pl-2 pr-4 text-[14px] font-medium ${dark ? "bg-white/[.08] text-white" : "border border-ink/10 bg-white text-ink"}`}>
      <span className="grid h-7 w-7 place-items-center rounded-full" style={{ background: "var(--tile-accent, var(--app-accent-soft))", color: "var(--ink)" }}>
        <Icon name={icon} size={15} />
      </span>
      {children}
    </span>
  );
}

/* ----------------------------------------------------------------- frames */

/** The tinted stage a drawn screen or diagram stands on. */
export function Stage({ children, className = "", dark = false }: { children: React.ReactNode; className?: string; dark?: boolean }) {
  return (
    <div
      className={`relative isolate grid place-items-center overflow-hidden rounded-[32px] p-6 sm:p-10 ${className}`}
      style={{
        background: dark
          ? "var(--tile-dark, var(--ink))"
          : "linear-gradient(140deg, var(--app-tint-1) 0%, var(--app-tint-2) 100%)",
      }}
    >
      {children}
    </div>
  );
}

/** A phone body around a small drawn screen. */
export function PhoneFrame({ children, label, className = "" }: { children: React.ReactNode; label: string; className?: string }) {
  return (
    <div
      className={`w-[250px] max-w-full rounded-[38px] bg-(--app-bezel) p-[9px] shadow-[0_40px_70px_-34px_rgba(26,18,51,.6)] ${className}`}
      role="img"
      aria-label={label}
    >
      <div className="relative overflow-hidden rounded-[30px] bg-white">
        <span className="absolute left-1/2 top-2 z-[1] h-[18px] w-[72px] -translate-x-1/2 rounded-full bg-(--app-bezel)" aria-hidden />
        <div className="px-4 pb-5 pt-10">{children}</div>
      </div>
    </div>
  );
}

/** A browser window with an address, for the ordering site. */
export function BrowserFrame({ url, children, label, className = "" }: { url: string; children: React.ReactNode; label: string; className?: string }) {
  return (
    <div className={`w-full overflow-hidden rounded-[20px] bg-white shadow-[0_40px_70px_-40px_rgba(26,18,51,.55)] ring-1 ring-ink/8 ${className}`} role="img" aria-label={label}>
      <div className="flex items-center gap-3 border-b border-ink/8 px-4 py-3">
        <span className="flex gap-1.5" aria-hidden>
          {[0, 1, 2].map((d) => (
            <span key={d} className="h-2.5 w-2.5 rounded-full bg-ink/12" />
          ))}
        </span>
        <span className="flex-1 truncate rounded-full bg-surface px-3 py-1 text-center text-[12px] text-ink/65">{url}</span>
      </div>
      <div className="p-4">{children}</div>
    </div>
  );
}

/** A filled round tick. */
export function Tick({ size = 20 }: { size?: number }) {
  return (
    <span
      className="grid shrink-0 place-items-center rounded-full"
      style={{ width: size, height: size, background: "var(--step, var(--orange))", color: "var(--on-step, var(--on-accent))" }}
      aria-hidden
    >
      <Icon name="check" size={size * 0.58} />
    </span>
  );
}

/* ----------------------------------------------------------- food safety */

/** Sample readings for the drawn Food & Safety screens (illustrative, as on the landing page). */
export const TEMPS = [
  { label: "Fridge 1", value: "3°C", range: "≤ 5°C", f: 0.62 },
  { label: "Freezer", value: "−19°C", range: "≤ −18°C", f: 0.86 },
  { label: "Hot hold", value: "65°C", range: "≥ 63°C", f: 0.74 },
];

/** A reading as a bar inside its allowed range. */
export function TempRow({ t, dark = false }: { t: (typeof TEMPS)[number]; dark?: boolean }) {
  return (
    <div className={`rounded-[14px] px-3 py-2.5 ${dark ? "bg-white/[.07]" : "bg-surface"}`}>
      <div className="flex items-baseline justify-between gap-2">
        <span className={`text-[12px] ${dark ? "text-white/65" : "text-ink/65"}`}>{t.label}</span>
        <span className={`font-display text-[16px] font-semibold tabular-nums ${dark ? "text-white" : "text-ink"}`}>{t.value}</span>
      </div>
      <div className={`mt-2 h-1.5 overflow-hidden rounded-full ${dark ? "bg-white/12" : "bg-ink/8"}`}>
        <div className="grow-x h-full rounded-full" style={{ width: `${t.f * 100}%`, background: LINE }} />
      </div>
      <p className={`mt-1.5 flex items-center gap-1.5 text-[10.5px] ${dark ? "text-white/50" : "text-ink/50"}`}>
        <Tick size={11} /> In range · {t.range}
      </p>
    </div>
  );
}

/** The Food & Safety app on a phone: today's readings and the day's checks. */
export function SafetyPhone({ className = "" }: { className?: string }) {
  return (
    <PhoneFrame label="Food & Safety on a phone, with today's temperature readings and checks" className={className}>
      <p className="text-[11px] text-ink/50">Today</p>
      <p className="font-display text-[17px] font-semibold tracking-[-0.02em] text-ink">Temperature log</p>
      <div className="mt-3 space-y-2">
        {TEMPS.map((t) => (
          <TempRow key={t.label} t={t} />
        ))}
      </div>
      <div className="mt-3 flex items-center justify-between rounded-[14px] px-3 py-2.5 text-[12px] font-medium" style={{ background: "var(--app-main-soft)", color: "var(--app-main)" }}>
        Opening checks
        <span className="tabular-nums">Done</span>
      </div>
    </PhoneFrame>
  );
}
