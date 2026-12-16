"use client";

import { SectionVariants } from "@/components/v1/variants/SectionVariants";
import { Loyalty as A } from "./customers/A";
import { LoyaltyB as B } from "./customers/B";
import { LoyaltyC as C } from "./customers/C";

/** Three layouts for this section; the switch in its corner picks one. */
export function Loyalty() {
  return (
    <SectionVariants
      id="customers"
      variants={[
        { c: A, tone: "light" },
        { c: B, tone: "light" },
        { c: C, tone: "light" },
      ]}
    />
  );
}
