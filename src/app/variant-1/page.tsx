import type { Metadata } from "next";
import { DesktopOnly } from "@/components/review/DesktopOnly";
import { MotionRoot } from "@/components/ui/MotionRoot";
import { SiteV1 } from "@/components/v1/SiteV1";

export const metadata: Metadata = { title: "ShopCube website design: Variant 1" };

export default function Variant1() {
  return (
    <DesktopOnly name="Variant 1" preview="/images/preview-variant-1.jpg">
      <MotionRoot />
      <SiteV1 />
    </DesktopOnly>
  );
}
