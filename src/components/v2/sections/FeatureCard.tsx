export type Tone = { bg: string; dark: boolean; border?: boolean };
export type Feature = { icon: React.ReactNode; title: string; text: string };

const ICON = "[&>svg]:h-full [&>svg]:w-full";
const TITLE = "font-display font-semibold leading-[1.15] tracking-[-0.02em]";
const SHELL = "fan-card relative shrink-0 overflow-hidden rounded-[28px] h-[clamp(270px,40svh,360px)] w-[300px]";
const SHADOW = "shadow-[0_24px_44px_-30px_rgba(28,20,50,.5)]";

/** One feature: a flat colour card with the title on top and a small icon below. */
export function FeatureCard({ item, tone, index }: { item: Feature; tone: Tone; index: number }) {
  const fade = (n: number) => `color-mix(in srgb, ${tone.dark ? "#fff" : "var(--ink)"} ${n}%, transparent)`;
  const style = {
    "--k": index - 1.5,
    color: tone.dark ? "#fff" : "var(--ink)",
    border: tone.border ? `1px solid ${fade(10)}` : undefined,
    background: tone.bg,
  } as React.CSSProperties;

  return (
    <li className={`${SHELL} ${SHADOW} flex flex-col justify-between p-7`} style={style}>
      <div>
        <h3 className={`${TITLE} text-[23px]`}>{item.title}</h3>
        <p className="mt-3 text-[15px] leading-relaxed" style={{ color: fade(80) }}>
          {item.text}
        </p>
      </div>
      {/* 32px icon in a 64px square; sizes set inline so they never wait on a stylesheet */}
      <span className={`block shrink-0 ${ICON}`} style={{ width: 64, height: 64, padding: 16, borderRadius: 18, background: fade(tone.dark ? 16 : 8) }}>
        {item.icon}
      </span>
    </li>
  );
}
