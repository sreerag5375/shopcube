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
    id: "ecosystem",
    number: "07",
    tag: "One platform",
    title: "One connected operation.",
    description:
      "From the customer’s first tap to the report at the end of the day, nothing gets retyped.",
  },
];

/** Scroll units: 1 for the hero, one per stage, plus a hold at the end. */
export const HERO_UNITS = 1;
export const END_HOLD_UNITS = 0.6;
export const TOTAL_UNITS = HERO_UNITS + STAGES.length + END_HOLD_UNITS;

/** Timeline value t in [0, TOTAL_UNITS]: t < 1 is the hero, stage i spans [i+1, i+2). */
export function stageFromT(t: number) {
  const s = Math.floor(t - HERO_UNITS);
  return Math.max(-1, Math.min(STAGES.length - 1, s));
}
