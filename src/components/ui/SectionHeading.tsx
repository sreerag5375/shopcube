import { Reveal } from "./Reveal";

export function SectionHeading({
  eyebrow,
  title,
  lede,
  align = "left",
  size = "md",
  className = "",
  tone = "light",
}: {
  eyebrow?: string;
  title: React.ReactNode;
  lede?: React.ReactNode;
  align?: "left" | "center";
  size?: "md" | "lg";
  className?: string;
  tone?: "light" | "dark";
}) {
  const dark = tone === "dark";
  return (
    <Reveal group className={`${align === "center" ? "mx-auto text-center" : ""} max-w-[760px] ${className}`}>
      {eyebrow && (
        <p
          className={`label-caps mb-5 flex items-center gap-3 ${dark ? "text-white/70" : "text-ink/70"} ${align === "center" ? "justify-center" : ""}`}
        >
          <span className="inline-block h-2 w-2 rounded-full bg-orange" />
          {eyebrow}
        </p>
      )}
      <h2
        className={`font-display heading-tight font-semibold ${dark ? "text-white" : "text-ink"} ${
          size === "lg" ? "text-[38px] sm:text-[48px] lg:text-[56px]" : "text-[34px] sm:text-[42px] lg:text-[50px]"
        }`}
      >
        {title}
      </h2>
      {lede && (
        <p className={`mt-5 max-w-[560px] text-[16px] leading-relaxed lg:text-[17px] ${dark ? "text-white/65" : "text-muted"} ${align === "center" ? "mx-auto" : ""}`}>
          {lede}
        </p>
      )}
    </Reveal>
  );
}
