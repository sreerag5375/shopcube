import Link from "next/link";
import { Reveal } from "@/components/ui/Reveal";

/* ------------------------------------------------------------------ icons */

const S = {
  fill: "none",
  stroke: "currentColor",
  strokeWidth: 1.8,
  strokeLinecap: "round" as const,
  strokeLinejoin: "round" as const,
};

export function ArrowRight({ size = 16 }: { size?: number }) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 24 24"
      {...S}
      strokeWidth={2}
      aria-hidden
    >
      <path d="M5 12h14M13 6l6 6-6 6" />
    </svg>
  );
}

export function ArrowUpRight({ size = 16 }: { size?: number }) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 24 24"
      {...S}
      strokeWidth={2}
      aria-hidden
    >
      <path d="M7 17 17 7M8 7h9v9" />
    </svg>
  );
}

export function Check({ size = 16 }: { size?: number }) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 24 24"
      {...S}
      strokeWidth={2.2}
      aria-hidden
    >
      <path d="M20 6 9 17l-5-5" />
    </svg>
  );
}

/** Line icons for the products and services, drawn on a 24 unit grid. */
export const ICONS: Record<string, string> = {
  pos: "M3 5h18v11H3zM8 20h8M12 16v4",
  payments: "M3 6h18v12H3zM3 10h18M7 15h4",
  website: "M3 5h18v14H3zM3 9h18M7 7h.01M10 7h.01",
  kiosk: "M7 2h10v14H7zM10 20h4M12 16v4M10 6h4",
  invoices: "M6 3h12v18l-3-2-3 2-3-2-3 2zM9 8h6M9 12h6",
  marketing: "M3 11v2l13 5V6L3 11ZM16 9a3 3 0 0 1 0 6M6 13l1 6h3l-1-5",
  loyalty:
    "M4 11h16v9H4zM3 7h18v4H3zM12 7v13M12 7c-5 0-5-5-2-4 1 .4 2 2 2 4Zm0 0c5 0 5-5 2-4-1 .4-2 2-2 4Z",
  "customer-directory":
    "M9 11a3.5 3.5 0 1 0 0-7 3.5 3.5 0 0 0 0 7Zm-6 9a6 6 0 0 1 12 0M16 4.3a3.5 3.5 0 0 1 0 6.4M18 14.5a6 6 0 0 1 3 5.5",
  staff: "M12 11a4 4 0 1 0 0-8 4 4 0 0 0 0 8ZM5 21a7 7 0 0 1 14 0M12 14v3",
  payroll: "M12 21a9 9 0 1 0 0-18 9 9 0 0 0 0 18ZM12 7v5l3 2",
  hardware: "M4 4h16v11H4zM9 19h6M12 15v4",
  "menu-setup": "M5 4h14v16H5zM9 9h6M9 13h6",
  "hardware-setup": "M6 9V3h12v6M6 17H4v-8h16v8h-2M7 14h10v7H7z",
  "multi-site": "M3 21V9l6-4 6 4v12M15 21V12l3-2 3 2v9M7 21v-4h4v4",
  "staff-training": "M3 7l9-4 9 4-9 4-9-4ZM7 9v5c0 1.5 2.5 3 5 3s5-1.5 5-3V9",
  support:
    "M4 13a8 8 0 0 1 16 0v4a2 2 0 0 1-2 2h-1v-6h3M4 13v4a2 2 0 0 0 2 2h1v-6H4",
  "custom-development": "M8 8l-4 4 4 4M16 8l4 4-4 4M14 5l-4 14",
  play: "M8 5v14l11-7z",
  mail: "M3 5h18v14H3zM3 6l9 7 9-7",
  admin: "M4 20V10M10 20V4M16 20v-7M22 20H2",
  "food-safety": "M14 14.8V4a2 2 0 0 0-4 0v10.8a4 4 0 1 0 4 0ZM12 17.5V11",
  consultant:
    "M9 11a4 4 0 1 0 0-8 4 4 0 0 0 0 8ZM2 21a7 7 0 0 1 11.5-5.4M16 15l2 2 4-4",
  vendor:
    "M3 9l1.5-5h15L21 9M3 9h18v11H3zM3 9c0 1.7 1.3 3 3 3s3-1.3 3-3c0 1.7 1.3 3 3 3s3-1.3 3-3c0 1.7 1.3 3 3 3s3-1.3 3-3M9 20v-5h6v5",
};

export function Icon({
  name,
  size = 22,
  className = "",
}: {
  name: string;
  size?: number;
  className?: string;
}) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 24 24"
      {...S}
      className={className}
      aria-hidden
    >
      <path d={ICONS[name] ?? ICONS.pos} />
    </svg>
  );
}

/** An icon on the variant's light gradient tile, the same tile the roles section uses. */
export function IconTile({
  name,
  tone = "main",
  size = "md",
}: {
  name: string;
  tone?: "main" | "accent" | "dark";
  size?: "md" | "lg";
}) {
  const bg = {
    main: "var(--tile-main, var(--app-main))",
    accent: "var(--tile-accent, var(--app-accent))",
    dark: "var(--tile-dark, var(--ink))",
  }[tone];
  const fg = {
    main: "var(--on-tile-main, #fff)",
    accent: "var(--app-on-accent)",
    dark: "#fff",
  }[tone];
  const box =
    size === "lg" ? "h-14 w-14 rounded-[18px]" : "h-12 w-12 rounded-[15px]";
  return (
    <span
      className={`grid shrink-0 place-items-center ${box}`}
      style={{ background: bg, color: fg }}
    >
      <Icon name={name} size={size === "lg" ? 26 : 22} />
    </span>
  );
}

/* ---------------------------------------------------------------- layout */

/** A section title with a muted second half, matching the landing page's headings. */
export function Heading({
  title,
  muted,
  lede,
  center = false,
  dark = false,
  as: Tag = "h2",
}: {
  title: React.ReactNode;
  muted?: React.ReactNode;
  lede?: React.ReactNode;
  center?: boolean;
  dark?: boolean;
  as?: "h2" | "h3";
}) {
  return (
    <Reveal className={`max-w-[760px] ${center ? "mx-auto text-center" : ""}`}>
      <Tag
        className={`font-display heading-tight text-balance text-[32px] font-semibold sm:text-[40px] lg:text-[46px] ${dark ? "text-white" : "text-ink"}`}
      >
        {title}
        {muted && (
          <span className={dark ? "text-white/45" : "text-ink/45"}>
            {" "}
            {muted}
          </span>
        )}
      </Tag>
      {lede && (
        <p
          className={`mt-5 max-w-[620px] text-pretty text-[16px] leading-relaxed lg:text-[17px] ${dark ? "text-white/65" : "text-muted"} ${center ? "mx-auto" : ""}`}
        >
          {lede}
        </p>
      )}
    </Reveal>
  );
}

/** The closing panel of a page: a dark card with one clear next step. */
export function CtaPanel({
  title,
  muted,
  text,
  primary = { href: "/contact", label: "Get in touch" },
  secondary,
}: {
  title: React.ReactNode;
  muted?: React.ReactNode;
  text?: React.ReactNode;
  primary?: { href: string; label: string };
  secondary?: { href: string; label: string };
}) {
  return (
    <section className="bg-canvas pb-20 pt-4 lg:pb-28">
      <div className="container-x">
        <Reveal className="relative isolate overflow-hidden rounded-[34px] bg-ink px-7 py-14 text-white sm:px-12 lg:px-16 lg:py-20">
          {/* a soft light from the accent colour, the same glow the dark landing sections use */}
          <div
            className="pointer-events-none absolute -right-24 -top-32 -z-10 h-[420px] w-[420px] rounded-full opacity-60 blur-3xl"
            style={{
              background:
                "radial-gradient(closest-side, color-mix(in srgb, var(--orange) 45%, transparent), transparent)",
            }}
            aria-hidden
          />
          <div className="flex flex-col gap-10 lg:flex-row lg:items-end lg:justify-between">
            <div className="max-w-[640px]">
              <h2 className="font-display heading-tight text-balance text-[30px] font-semibold sm:text-[38px] lg:text-[44px]">
                {title}
                {muted && <span className="text-white/45"> {muted}</span>}
              </h2>
              {text && (
                <p className="mt-5 max-w-[540px] text-pretty text-[16px] leading-relaxed text-white/65">
                  {text}
                </p>
              )}
            </div>
            <div className="flex flex-wrap gap-3">
              <Link href={primary.href} data-magnetic className="btn btn-white">
                {primary.label}
              </Link>
              {secondary && (
                <Link
                  href={secondary.href}
                  className="btn border border-white/25 text-white hover:border-white/60"
                >
                  {secondary.label}
                </Link>
              )}
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}

/** A tablet body around one of the drawn product screens, as in the roles section. */
export function Tablet({
  children,
  label,
}: {
  children: React.ReactNode;
  label: string;
}) {
  return (
    <div className="rounded-[26px] bg-(--app-bezel) p-[10px] shadow-[0_50px_90px_-40px_rgba(26,18,51,.6)]">
      <div
        className="relative overflow-hidden rounded-[17px]"
        style={{ aspectRatio: "1800 / 1251", containerType: "inline-size" }}
        role="img"
        aria-label={label}
      >
        {children}
      </div>
    </div>
  );
}

/** A numbered run of steps, used for "how it works" and "what happens next". */
export function Steps({
  items,
  dark = false,
}: {
  items: { title: string; text: string }[];
  dark?: boolean;
}) {
  return (
    <Reveal
      group
      as="ul"
      className={`grid gap-4 ${items.length === 3 ? "md:grid-cols-3" : "md:grid-cols-2"}`}
    >
      {items.map((s, i) => (
        <li
          key={s.title}
          className={`relative rounded-[28px] p-7 lg:p-8 ${dark ? "bg-white/[.06] text-white" : "border border-ink/8 bg-white"}`}
        >
          <span
            className="font-display grid h-10 w-10 place-items-center rounded-full text-[15px] font-semibold tabular-nums"
            style={{
              background: "var(--step, var(--orange))",
              color: "var(--on-step, var(--on-accent))",
            }}
          >
            {i + 1}
          </span>
          <h3
            className={`font-display mt-6 text-[20px] font-semibold tracking-[-0.02em] ${dark ? "text-white" : "text-ink"}`}
          >
            {s.title}
          </h3>
          <p
            className={`mt-2 text-pretty text-[15px] leading-relaxed ${dark ? "text-white/60" : "text-muted"}`}
          >
            {s.text}
          </p>
        </li>
      ))}
    </Reveal>
  );
}

/** "Prefer email?" with ShopCube's address, for the side of every form. */
export function EmailLine({
  lead = "Prefer email?",
  className = "",
}: {
  lead?: string;
  className?: string;
}) {
  return (
    <p className={`text-[15px] text-muted ${className}`}>
      {lead}{" "}
      <a
        href="mailto:info@shopcube.co.uk"
        className="font-medium text-ink underline decoration-ink/25 underline-offset-4 transition-colors hover:decoration-ink"
      >
        info@shopcube.co.uk
      </a>
    </p>
  );
}

/** A form in a white card, with a column beside it for what happens next and other ways in. */
export function FormSection({
  id,
  title,
  note = "Fields marked * are required.",
  aside,
  children,
}: {
  id: string;
  title: string;
  note?: string;
  aside: React.ReactNode;
  children: React.ReactNode;
}) {
  return (
    <section id={id} className="scroll-mt-20 bg-canvas py-20 lg:py-28">
      <div className="container-x grid gap-10 lg:grid-cols-[minmax(0,1.25fr)_minmax(0,0.75fr)] lg:gap-14">
        <Reveal className="rounded-[32px] border border-ink/8 bg-white p-6 shadow-[0_40px_80px_-60px_rgba(20,14,40,.45)] sm:p-10">
          <h2 className="font-display heading-tight text-[28px] font-semibold text-ink sm:text-[34px]">
            {title}
          </h2>
          <p className="mt-2 text-[14.5px] text-muted">{note}</p>
          <div className="mt-8">{children}</div>
        </Reveal>
        <aside className="space-y-6 lg:sticky lg:top-28 lg:self-start">
          {aside}
        </aside>
      </div>
    </section>
  );
}

/** A short numbered list for the side of a form. */
export function NextSteps({
  title,
  items,
}: {
  title: string;
  items: { title: string; text: string }[];
}) {
  return (
    <Reveal className="rounded-[28px] bg-white p-7 ring-1 ring-ink/8">
      <h3 className="font-display text-[19px] font-semibold tracking-[-0.02em] text-ink">
        {title}
      </h3>
      <ol className="mt-6 space-y-6">
        {items.map((s, i) => (
          <li key={s.title} className="flex gap-4">
            <span
              className="font-display grid h-8 w-8 shrink-0 place-items-center rounded-full text-[13px] font-semibold tabular-nums"
              style={{
                background: "var(--step, var(--orange))",
                color: "var(--on-step, var(--on-accent))",
              }}
            >
              {i + 1}
            </span>
            <div>
              <p className="text-[15px] font-semibold text-ink">{s.title}</p>
              <p className="mt-1 text-pretty text-[14px] leading-relaxed text-muted">
                {s.text}
              </p>
            </div>
          </li>
        ))}
      </ol>
    </Reveal>
  );
}
