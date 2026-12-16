"use client";

import { STAGES } from "./stages";

/**
 * The active stage as a compact white card (number, title, short description).
 * When the story is complete it turns into the closing message with the CTA.
 */
export function StageCard({ active, final = false }: { active: number; final?: boolean }) {
  const idx = Math.max(0, active);
  const s = STAGES[idx];

  if (final) {
    return (
      <div key="final" className="stage-swap w-[420px] max-w-[40vw] rounded-[24px] bg-ink p-7 text-white shadow-[0_30px_80px_-30px_rgba(0,0,0,.5)]">
        <p className="label-caps flex items-center gap-2.5 text-orange">
          <span className="inline-block h-2 w-2 rounded-full bg-orange" />
          ShopCube
        </p>
        <h2 className="font-display heading-tight mt-4 text-[30px] font-semibold">
          One connected restaurant.
          <br />
          <span className="text-white/60">First order to final report.</span>
        </h2>
        <a href="#platform" className="btn btn-orange btn-sm mt-6">
          Explore the platform
          <ArrowDown />
        </a>
      </div>
    );
  }

  return (
    <div className="w-[420px] max-w-[40vw] rounded-[24px] bg-white p-6 shadow-[0_30px_80px_-30px_rgba(0,0,0,.35)]">
      <div key={s.id} className="stage-swap flex items-start gap-4">
        <div className="grid h-10 w-10 shrink-0 place-items-center rounded-[12px] bg-orange font-display text-[14px] font-semibold text-white">
          {s.number}
        </div>
        <div className="min-w-0">
          <p className="label-caps text-orange">{s.tag}</p>
          <h2 className="font-display heading-tight mt-1.5 text-[24px] font-semibold text-ink">{s.title}</h2>
          <p className="mt-2 text-[14.5px] leading-relaxed text-muted">{s.description}</p>
        </div>
      </div>
    </div>
  );
}

function ArrowDown() {
  return (
    <svg width="14" height="14" viewBox="0 0 16 16" fill="none" aria-hidden>
      <path d="M8 2v11M3.5 8.5 8 13l4.5-4.5" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}
