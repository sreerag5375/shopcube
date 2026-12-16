"use client";

import type { ComponentType } from "react";
import { SectionSwitch } from "./SectionSwitch";
import { useSectionVariant, type SectionVariant } from "./sectionVariantStore";

export type VariantEntry = { c: ComponentType; tone?: "light" | "dark" };

/**
 * Renders one of a section's layouts, with the switch to pick another.
 * `locked` pins a layout and hides the switch; the other layouts stay in
 * the codebase for later.
 */
export function SectionVariants({ id, variants, locked }: { id: string; variants: VariantEntry[]; locked?: SectionVariant }) {
  const chosen = useSectionVariant(id);
  const v = locked ?? chosen;
  const i = Math.min("abc".indexOf(v), variants.length - 1);
  const entry = variants[Math.max(0, i)];
  const Section = entry.c;
  return (
    <div className="relative">
      <Section />
      {!locked && variants.length > 1 && <SectionSwitch id={id} count={variants.length} tone={entry.tone} />}
    </div>
  );
}
