"use client";

import { SectionVariants } from "@/components/v1/variants/SectionVariants";
import { Partners as A } from "./partners/A";
import { PartnersB as B } from "./partners/B";
import { PartnersC as C } from "./partners/C";

/** Three layouts for this section; the switch in its corner picks one. */
export function Partners() {
  return (
    <SectionVariants
      id="partners"
      variants={[
        { c: A, tone: "dark" },
        { c: B, tone: "light" },
        { c: C, tone: "light" },
      ]}
    />
  );
}
