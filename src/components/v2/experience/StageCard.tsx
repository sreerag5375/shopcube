"use client";

import { STAGES } from "./stages";

/** Where a card sits, given how many cards have landed on top of it. */
function place(depth: number): React.CSSProperties {
  // still to come: parked below the edge of the screen
  if (depth < 0) return { transform: "translateY(calc(100% + 140px)) rotate(2.5deg)", opacity: 1 };
  if (depth === 0) return { transform: "none", opacity: 1 };
  // already read: two edges stay visible behind the current card
  if (depth <= 2) return { transform: `translateY(${depth * -14}px) scale(${1 - depth * 0.05})`, opacity: 1 };
  return { transform: "translateY(-28px) scale(.88)", opacity: 0 };
}

const MOVE =
  "origin-top transition-[transform,opacity] duration-700 ease-[cubic-bezier(.2,.8,.2,1)] motion-reduce:transition-none";

/**
 * The story as a deck: every stage is its own card that slides up and lands on
 * the one before, so a change of stage is something you see happen. The closing
 * message is the last card. `--stage-f` (0 to 1, set by the scroll handler on a
 * parent) fills the current step of the progress line.
 */
export function StageCard({ active, final = false }: { active: number; final?: boolean }) {
  return (
    <div className="relative w-full max-w-[460px]">
      <div className="grid">
        {STAGES.map((s, i) => {
          const depth = (final ? STAGES.length : active) - i;
          const on = depth === 0;
          return (
            <div
              key={s.id}
              inert={!on}
              className={`${MOVE} flex flex-col justify-between rounded-[26px] border p-5 [grid-area:1/1] sm:p-7 ${
                on
                  ? "border-transparent bg-white shadow-[0_34px_80px_-28px_rgba(0,0,0,.45)]"
                  : "border-ink/8 bg-[#f6f6f5]/80"
              }`}
              style={{ zIndex: i, ...place(depth) }}
            >
              {/* the cards behind are see-through, so their content steps out of the way */}
              <div className={`flex items-start gap-4 transition-opacity duration-300 sm:gap-5 ${depth > 0 ? "opacity-0" : ""}`}>
                <div className="grid h-11 w-11 shrink-0 place-items-center rounded-[14px] bg-orange bg-(image:--step) font-display text-[16px] font-semibold text-(--on-step,var(--on-accent)) sm:h-[52px] sm:w-[52px] sm:text-[18px]">
                  {s.number}
                </div>
                <div className="min-w-0">
                  <p className="label-caps text-orange">{s.tag}</p>
                  <h2 className="font-display heading-tight mt-1.5 text-[23px] font-semibold text-ink sm:text-[27px]">
                    {s.title}
                  </h2>
                  <p className="mt-2 text-[14.5px] leading-relaxed text-muted sm:text-[15px]">{s.description}</p>
                </div>
              </div>

              <div className="mt-5 flex gap-1.5 sm:mt-6" aria-hidden>
                {STAGES.map((step, j) => (
                  <span key={step.id} className="h-[3px] flex-1 overflow-hidden rounded-full bg-ink/10">
                    <span
                      className="block h-full origin-left bg-orange"
                      // one gradient across all the steps: each shows its own slice
                      style={{
                        backgroundImage: "var(--fill-line)",
                        backgroundSize: `${STAGES.length * 100}% 100%`,
                        backgroundPosition: `${(j / (STAGES.length - 1)) * 100}% 0`,
                        transform: j < i ? "none" : j === i && on ? "scaleX(var(--stage-f, 0))" : "scaleX(0)" }}
                    />
                  </span>
                ))}
              </div>
            </div>
          );
        })}
      </div>

      <div
        inert={!final}
        className={`${MOVE} absolute inset-x-0 bottom-0 rounded-[26px] bg-ink p-6 text-white shadow-[0_34px_80px_-28px_rgba(0,0,0,.55)] sm:p-7`}
        style={{ zIndex: STAGES.length, ...place(final ? 0 : -1) }}
      >
        <p className="label-caps flex items-center gap-2.5 text-orange">
          <span className="inline-block h-2 w-2 rounded-full bg-orange" />
          ShopCube
        </p>
        <h2 className="font-display heading-tight mt-4 text-[26px] font-semibold sm:text-[30px]">
          One connected business.
          <br />
          <span className="text-white/60">First order to final report.</span>
        </h2>
        <a href="#platform" className="btn btn-orange btn-story btn-sm mt-6">
          Explore the platform
          <ArrowDown />
        </a>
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
