import type { Metadata } from "next";
import { DesktopOnly } from "@/components/review/DesktopOnly";
import { MotionRoot } from "@/components/ui/MotionRoot";
import { SiteV2 } from "@/components/v2/SiteV2";

export const metadata: Metadata = { title: "ShopCube website design: Variant 2" };

export default function Variant2() {
  return (
    <DesktopOnly name="Variant 2" preview="/images/preview-variant-2.jpg">
      <MotionRoot />
      <SiteV2 />
    </DesktopOnly>
  );
}
