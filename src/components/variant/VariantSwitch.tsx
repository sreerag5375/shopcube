"use client";

import { useEffect } from "react";
import { setVariant, useVariant, type Variant } from "./variantStore";

const OPTIONS: { v: Variant; label: string; hint: string }[] = [
  { v: "a", label: "01", hint: "Café · open stage list" },
  { v: "b", label: "02", hint: "Neighbourhood · animated sections" },
];

/** Bottom-left toggle between the two design variants. */
export function VariantSwitch() {
  const variant = useVariant();

  useEffect(() => {
    document.body.dataset.variant = variant;
  }, [variant]);

  // Keep clear of the Next.js dev indicator, which sits in the same corner.
  const left = process.env.NODE_ENV === "development" ? 88 : 24;

  return (
    <div
      className="fixed bottom-6 z-[60] flex items-center gap-1 rounded-full border border-ink/10 bg-white/90 p-1 pl-3 shadow-[0_12px_30px_-12px_rgba(0,0,0,.35)] backdrop-blur"
      style={{ left }}
      role="radiogroup"
      aria-label="Design variant"
    >
      <span className="label-caps mr-2 text-ink/60">Variant</span>
      {OPTIONS.map((o) => {
        const on = o.v === variant;
        return (
          <button
            key={o.v}
            type="button"
            role="radio"
            aria-checked={on}
            title={o.hint}
            onClick={() => setVariant(o.v)}
            className={`h-8 rounded-full px-3.5 font-display text-[13px] font-semibold transition-colors ${
              on ? "bg-ink text-white" : "text-ink/70 hover:bg-surface"
            }`}
          >
            {o.label}
          </button>
        );
      })}
    </div>
  );
}
