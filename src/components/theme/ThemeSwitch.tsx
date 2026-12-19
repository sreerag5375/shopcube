"use client";

import { useLayoutEffect } from "react";
import { setTheme, THEMES, useTheme, type ThemeId } from "./themeStore";

/** Bottom-left switch between the colour versions of the site. */
export function ThemeSwitch() {
  const theme = useTheme();

  useLayoutEffect(() => {
    document.documentElement.dataset.theme = theme;
  }, [theme]);

  // keep clear of the Next.js dev indicator, which sits in the same corner
  const left = process.env.NODE_ENV === "development" ? 72 : 24;

  return (
    <div
      role="radiogroup"
      aria-label="Colour variant"
      className="fixed bottom-6 z-[60] flex items-center gap-1 rounded-full border border-ink/10 bg-white p-1 pl-4 shadow-[0_12px_30px_-12px_rgba(0,0,0,.35)]"
      style={{ left }}
    >
      <span className="mr-2 text-[13px] font-medium text-ink/70">Variant</span>
      {(Object.keys(THEMES) as ThemeId[]).map((id) => {
        const on = id === theme;
        const [a, b] = THEMES[id].swatch;
        return (
          <button
            key={id}
            type="button"
            role="radio"
            aria-checked={on}
            title={THEMES[id].hint}
            onClick={() => setTheme(id)}
            className={`font-display flex h-9 items-center gap-2 rounded-full px-3 text-[13px] font-semibold text-ink transition-colors ${
              on ? "bg-ink/10" : "hover:bg-ink/5"
            }`}
          >
            <span className="h-4 w-4 rounded-full" style={{ background: `linear-gradient(135deg, ${a} 50%, ${b} 50%)` }} aria-hidden />
            {id}
          </button>
        );
      })}
    </div>
  );
}
