"use client";

import { useId, useState } from "react";

/**
 * Questions that open one at a time, in the landing FAQ's dark card style.
 * Each answer is a labelled region tied to its button, and stays closed until asked for.
 */
export function Accordion({ items }: { items: { q: string; a: string }[] }) {
  const [open, setOpen] = useState<number | null>(null);
  const uid = useId().replace(/[^a-zA-Z0-9_-]/g, "");

  return (
    <div className="rounded-[34px] bg-ink p-2.5 shadow-[0_44px_90px_-44px_rgba(0,0,0,.5)] lg:p-3">
      <ul className="space-y-2">
        {items.map((item, i) => {
          const on = open === i;
          const btn = `${uid}-q${i}`;
          const panel = `${uid}-a${i}`;
          return (
            <li
              key={item.q}
              className="overflow-hidden rounded-[26px] transition-colors duration-300"
              style={{
                background: on
                  ? "rgba(255,255,255,.085)"
                  : "rgba(255,255,255,.045)",
              }}
            >
              <h3>
                <button
                  id={btn}
                  type="button"
                  onClick={() => setOpen(on ? null : i)}
                  aria-expanded={on}
                  aria-controls={panel}
                  className="flex w-full items-center justify-between gap-6 rounded-[26px] px-6 py-5 text-left lg:px-8 lg:py-6"
                >
                  <span className="font-display text-[16px] font-medium leading-snug tracking-[-0.01em] text-white lg:text-[17.5px]">
                    {item.q}
                  </span>
                  <span
                    className="grid h-9 w-9 shrink-0 place-items-center rounded-full transition-colors duration-300"
                    style={{
                      background: on
                        ? "var(--faq-open, var(--orange))"
                        : "rgba(255,255,255,.09)",
                      color: on
                        ? "var(--faq-open-icon, var(--on-accent))"
                        : "rgba(255,255,255,.65)",
                    }}
                    aria-hidden
                  >
                    <svg
                      width="16"
                      height="16"
                      viewBox="0 0 24 24"
                      fill="none"
                      stroke="currentColor"
                      strokeWidth="1.9"
                      strokeLinecap="round"
                      className="transition-transform duration-500"
                      style={{ transform: on ? "rotate(45deg)" : "none" }}
                    >
                      <path d="M12 5v14M5 12h14" />
                    </svg>
                  </span>
                </button>
              </h3>
              <div
                id={panel}
                role="region"
                aria-labelledby={btn}
                inert={!on}
                className="grid transition-[grid-template-rows] duration-500 ease-[cubic-bezier(.2,.8,.2,1)]"
                style={{ gridTemplateRows: on ? "1fr" : "0fr" }}
              >
                <div className="overflow-hidden">
                  <p className="px-6 pb-6 pr-16 text-[14.5px] leading-relaxed text-white/60 lg:px-8 lg:pb-7 lg:pr-24">
                    {item.a}
                  </p>
                </div>
              </div>
            </li>
          );
        })}
      </ul>
    </div>
  );
}
