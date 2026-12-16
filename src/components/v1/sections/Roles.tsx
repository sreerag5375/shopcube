"use client";

import { SectionVariants } from "@/components/v1/variants/SectionVariants";
import { Roles as A } from "./roles/A";
import { RolesB as B } from "./roles/B";
import { RolesC as C } from "./roles/C";

/** Three layouts for this section; the switch in its corner picks one. */
export function Roles() {
  return (
    <SectionVariants
      id="roles"
      variants={[
        { c: A, tone: "light" },
        { c: B, tone: "light" },
        { c: C, tone: "dark" },
      ]}
    />
  );
}
