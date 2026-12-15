import { STAGES, HERO_UNITS } from "../stages";
import { clamp01, smoothstep } from "../progressStore";

/**
 * Per-frame derived story state shared by every animated object in the scene.
 * Updated once per frame by the camera rig (which runs first), then read by
 * the pathway, screens, highlights and characters.
 */
export const story = {
  t: 0,
  /** Active stage index (-1 = hero) and progress within it. */
  stage: -1,
  f: 0,
  /** Blend weight per stage, 0..1, with soft cross-fades at boundaries. */
  w: new Array<number>(STAGES.length).fill(0),
  time: 0,
  reducedMotion: false,
  /** Variant 02: pulses flow continuously along the revealed pathway. */
  flow: false,
};

export function updateStory(t: number, time: number) {
  story.t = t;
  story.time = time;
  const s = Math.floor(t - HERO_UNITS);
  story.stage = Math.max(-1, Math.min(STAGES.length - 1, s));
  story.f = clamp01(t - HERO_UNITS - story.stage);
  for (let i = 0; i < STAGES.length; i++) {
    const start = HERO_UNITS + i;
    const fadeIn = smoothstep(start - 0.15, start + 0.25, t);
    const fadeOut =
      i === STAGES.length - 1 ? 0 : smoothstep(start + 0.9, start + 1.25, t);
    story.w[i] = fadeIn * (1 - fadeOut);
  }
}

/** Convenience: combined weight for a set of stages, clipped to 1. */
export function weightOf(...stages: number[]) {
  let v = 0;
  for (const s of stages) v += story.w[s] ?? 0;
  return Math.min(1, v);
}

/** Progress of a sub-animation inside stage `s`, between local fractions a..b. */
export function within(s: number, a: number, b: number) {
  if (story.stage > s) return 1;
  if (story.stage < s) return 0;
  return smoothstep(a, b, story.f);
}
