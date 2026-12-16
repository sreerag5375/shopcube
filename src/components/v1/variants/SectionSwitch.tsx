"use client";

import { setSectionVariant, useSectionVariant, type SectionVariant } from "./sectionVariantStore";

const EDGE = "max(24px, calc((100vw - 1200px) / 2 + 40px))";
const ALL: SectionVariant[] = ["a", "b", "c"];

/** Small A / B / C control in a section's top-right corner. */
export function SectionSwitch({ id, count, tone = "light" }: { id: string; count: number; tone?: "light" | "dark" }) {
  const v = useSectionVariant(id);
  const dark = tone === "dark";
  return (
    <div
      role="radiogroup"
      aria-label="Section layout"
      className={`absolute top-6 z-20 flex items-center gap-0.5 rounded-full border p-0.5 backdrop-blur lg:top-8 ${
        dark ? "border-white/15 bg-white/10" : "border-ink/10 bg-white/80"
      }`}
      style={{ right: EDGE }}
    >
      {ALL.slice(0, count).map((x) => {
        const on = x === v;
        return (
          <button
            key={x}
            type="button"
            role="radio"
            aria-checked={on}
            title={`Layout ${x.toUpperCase()}`}
            onClick={() => setSectionVariant(id, x)}
            className={`font-display h-7 w-7 rounded-full text-[11px] font-semibold uppercase transition-colors ${
              on ? (dark ? "bg-white text-ink" : "bg-ink text-white") : dark ? "text-white/60 hover:text-white" : "text-ink/50 hover:text-ink"
            }`}
          >
            {x}
          </button>
        );
      })}
    </div>
  );
}
