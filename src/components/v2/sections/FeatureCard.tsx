import type { SectionVariant } from "@/components/shared/variants/sectionVariantStore";

/** `flat` is the plain colour for the original card, where `bg` is a gradient. */
export type Tone = { bg: string; flat?: string; dark: boolean; border?: boolean };
export type Feature = { icon: React.ReactNode; title: string; text: string };

const ICON = "[&>svg]:h-full [&>svg]:w-full";
const TITLE = "font-display font-semibold leading-[1.15] tracking-[-0.02em]";
const SHELL = "fan-card relative shrink-0 overflow-hidden rounded-[28px] h-[clamp(270px,40svh,360px)] w-[300px]";
const SHADOW = "shadow-[0_24px_44px_-30px_rgba(28,20,50,.5)]";
const QUIET = "shadow-[0_24px_44px_-34px_rgba(28,20,50,.35)]";

/** The gradient design b draws its icons with. Rendered once, next to the cards. */
export function FeatureLineGradient() {
  return (
    <svg width="0" height="0" className="absolute" aria-hidden>
      <defs>
        <linearGradient id="feature-line" gradientUnits="userSpaceOnUse" x1="3" y1="3" x2="21" y2="21">
          <stop offset="0" stopColor="var(--card-line-1)" />
          <stop offset=".55" stopColor="var(--card-line-2)" />
          <stop offset="1" stopColor="var(--card-line-3)" />
        </linearGradient>
      </defs>
    </svg>
  );
}

/**
 * One feature, in three designs:
 * a: full colour, one large flat line icon with faint rings around it
 * b: white, with a large line icon drawn in the brand gradient
 * c: the original card, flat colour with a small icon
 */
export function FeatureCard({ item, tone, index, design }: { item: Feature; tone: Tone; index: number; design: SectionVariant }) {
  const fade = (n: number) => `color-mix(in srgb, ${tone.dark ? "#fff" : "var(--ink)"} ${n}%, transparent)`;
  const k = { "--k": index - 1.5 } as React.CSSProperties;
  const colour = { ...k, color: tone.dark ? "#fff" : "var(--ink)", border: tone.border ? `1px solid ${fade(10)}` : undefined };

  if (design === "b") {
    return (
      <li className={`${SHELL} ${QUIET} flex flex-col justify-between border border-ink/8 bg-white p-8 text-ink`} style={k}>
        <span className={`h-[92px] w-[92px] -translate-x-2 [&>svg]:stroke-[url(#feature-line)] [&>svg]:[stroke-width:1.1] ${ICON}`}>{item.icon}</span>
        <div>
          <h3 className={`${TITLE} text-[24px]`}>{item.title}</h3>
          <p className="mt-3 text-[15px] leading-[1.5] text-muted">{item.text}</p>
        </div>
      </li>
    );
  }

  if (design === "c") {
    return (
      <li className={`${SHELL} ${SHADOW} flex flex-col justify-between p-7`} style={{ ...colour, background: tone.flat ?? tone.bg }}>
        <div>
          <h3 className={`${TITLE} text-[23px]`}>{item.title}</h3>
          <p className="mt-3 text-[15px] leading-relaxed" style={{ color: fade(80) }}>
            {item.text}
          </p>
        </div>
        <span className={`h-11 w-11 rounded-[14px] p-3 ${ICON}`} style={{ background: fade(tone.dark ? 16 : 8) }}>
          {item.icon}
        </span>
      </li>
    );
  }

  return (
    <li className={`${SHELL} ${SHADOW} flex flex-col p-7`} style={{ ...colour, background: tone.bg }}>
      <div className="relative grid min-h-0 flex-1 place-items-center">
        <span
          className="absolute aspect-square w-[230px]"
          style={{
            backgroundImage: `repeating-radial-gradient(circle, transparent 0 25px, ${fade(tone.dark ? 22 : 12)} 25.5px 26.5px, transparent 27px 28px)`,
            // the smallest ring would cross the icon, so the middle is masked out
            maskImage: "radial-gradient(circle, transparent 46px, #000 47px, #000 49px, transparent 110px)",
          }}
          aria-hidden
        />
        {/* a flat line icon on the card itself, no tile behind it */}
        <span className={`relative h-[72px] w-[72px] [&>svg]:[stroke-width:1.3] ${ICON}`} style={{ color: tone.dark ? "#fff" : "var(--ink)" }}>
          {item.icon}
        </span>
      </div>
      <h3 className={`${TITLE} text-[23px]`}>{item.title}</h3>
      <p className="mt-2.5 min-h-[45px] text-[15px] leading-[1.5]" style={{ color: fade(78) }}>
        {item.text}
      </p>
    </li>
  );
}
