export type Stage = {
  id: string;
  number: string;
  /** The ShopCube product doing the work at this point in the story. */
  tag: string;
  title: string;
  description: string;
};

export const STAGES: Stage[] = [
  {
    id: "customer",
    number: "01",
    tag: "QR & online ordering",
    title: "An order comes in.",
    description:
      "At the table by QR code, at the counter, or from your own ordering website.",
  },
  {
    id: "front-of-house",
    number: "02",
    tag: "POS & order management",
    title: "The till picks it up.",
    description:
      "Dine-in, takeaway and delivery land in one queue, with tables and bills on the same screen.",
  },
  {
    id: "kitchen",
    number: "03",
    tag: "Kitchen display & tickets",
    title: "The kitchen gets the ticket.",
    description:
      "Orders reach the right station on a kitchen screen or a printed ticket, split by section.",
  },
  {
    id: "payments",
    number: "04",
    tag: "Payments",
    title: "Payment is taken.",
    description:
      "By card online through Stripe, or on a ShopCube card machine at the counter or the table.",
  },
  {
    id: "team",
    number: "05",
    tag: "Staff & roles",
    title: "Every role sees its own work.",
    description:
      "Permissions decide who can open the till, change a menu or pull a report.",
  },
  {
    id: "owner",
    number: "06",
    tag: "Reporting",
    title: "The owner sees the whole business.",
    description:
      "Takings, orders and channel performance — for one venue or for every site you run.",
  },
  {
    id: "marketing",
    number: "07",
    tag: "Marketing & promotions",
    title: "Turn insights into action.",
    description:
      "Create campaigns, launch special offers and give customers more reasons to come back — all from one platform.",
  },
];

/** Scroll units: 1 for the hero, one per stage, plus the closing finale. */
export const HERO_UNITS = 1;
/** The finale after the last stage: the camera pulls back and the cube connects everything. */
export const END_HOLD_UNITS = 1.2;
/** Timeline value where the last stage ends and the finale begins. */
export const FINALE_START = HERO_UNITS + STAGES.length;
export const TOTAL_UNITS = HERO_UNITS + STAGES.length + END_HOLD_UNITS;

/**
 * Screens of scrolling the hero takes. Nothing moves in the hero unit, so it is
 * squeezed into a short stretch: the title stays up and hands over to stage 01
 * almost at once, instead of leaving an empty scene for a whole screen.
 */
export const HERO_SCROLL = 0.35;
/** Screens of scrolling for the whole story, with the hero squeezed as above. */
export const SCROLL_UNITS = TOTAL_UNITS - HERO_UNITS + HERO_SCROLL;

/** Timeline value t for a scroll position s, in screens from the top of the story. */
export function tFromScroll(s: number) {
  return s < HERO_SCROLL ? (s / HERO_SCROLL) * HERO_UNITS : HERO_UNITS + (s - HERO_SCROLL);
}

/**
 * How far into its unit each stage's card waits before it replaces the previous
 * card, so the card changes when the scene arrives rather than when it sets off:
 * 06 waits for the path to reach the owner's office, 07 for it to reach the screen.
 */
const CARD_DELAY = [0, 0, 0, 0, 0, 0.64, 0.32];

/** The card on show at t: the stage, held back by its delay. */
export function cardFromT(t: number) {
  const s = stageFromT(t);
  if (s >= 0 && t - HERO_UNITS - s < CARD_DELAY[s]) return s - 1;
  return s;
}

/** Timeline value t in [0, TOTAL_UNITS]: t < 1 is the hero, stage i spans [i+1, i+2). */
export function stageFromT(t: number) {
  const s = Math.floor(t - HERO_UNITS);
  return Math.max(-1, Math.min(STAGES.length - 1, s));
}
