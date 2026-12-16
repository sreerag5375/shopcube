"use client";

import { MotionRoot } from "@/components/ui/MotionRoot";
import { ScrollProgress } from "@/components/ui/ScrollProgress";
import { useVariant } from "@/components/variant/variantStore";
import { SiteV1 } from "@/components/v1/SiteV1";
import { SiteV2 } from "@/components/v2/SiteV2";

/**
 * Renders whichever design variant is selected. The two trees are independent,
 * except for components/shared, where a change shows up in both.
 */
export function Site() {
  const v2 = useVariant() === "b";
  return (
    <>
      <MotionRoot />
      <ScrollProgress />
      {v2 ? <SiteV2 /> : <SiteV1 />}
    </>
  );
}
