"use client";

import { SectionVariants } from "@/components/v1/variants/SectionVariants";
import { Standard as A } from "./features/A";
import { StandardB as B } from "./features/B";
import { StandardC as C } from "./features/C";

/** Three layouts for this section; the switch in its corner picks one. */
export function Standard() {
  return (
    <SectionVariants
      id="features"
      variants={[
        { c: A, tone: "light" },
        { c: B, tone: "light" },
        { c: C, tone: "light" },
      ]}
    />
  );
}
