"use client";

import { SectionVariants } from "@/components/shared/variants/SectionVariants";
import { OrderFlow as A } from "./how-it-works/A";
import { OrderFlowB as B } from "./how-it-works/B";
import { OrderFlowC as C } from "./how-it-works/C";

/** Three layouts exist; layout B is the one in use, the others are kept but hidden. */
export function OrderFlow() {
  return (
    <SectionVariants
      id="how-it-works"
      locked="b"
      variants={[
        { c: A, tone: "light" },
        { c: B, tone: "light" },
        { c: C, tone: "dark" },
      ]}
    />
  );
}
