export type Stage = {
  id: string;
  number: string;
  title: string;
  description: string;
};

export const STAGES: Stage[] = [
  {
    id: "customer",
    number: "01",
    title: "It starts with the customer.",
    description:
      "Give customers convenient ways to discover your menu, place orders and enjoy your service.",
  },
  {
    id: "front-of-house",
    number: "02",
    title: "Every order finds its place.",
    description:
      "Help your front-of-house team manage orders and serve customers with greater coordination.",
  },
  {
    id: "kitchen",
    number: "03",
    title: "The kitchen stays in sync.",
    description:
      "Keep your kitchen team informed with organised orders and a clearer view of preparation.",
  },
  {
    id: "payments",
    number: "04",
    title: "Payments become part of the experience.",
    description:
      "Support convenient online and in-person payments for customers.",
  },
  {
    id: "team",
    number: "05",
    title: "Everyone has a role. Everything stays connected.",
    description:
      "Help managers and staff coordinate their responsibilities and keep daily work organised.",
  },
  {
    id: "owner",
    number: "06",
    title: "See your business from a bigger picture.",
    description:
      "Understand business activity, monitor performance and make informed decisions.",
  },
  {
    id: "ecosystem",
    number: "07",
    title: "One connected business. Everything in sync.",
    description:
      "From the first customer interaction to the final business report, bring the essential parts of your operation together.",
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
