import { DesktopOnly } from "@/components/review/DesktopOnly";
import { MotionRoot } from "@/components/ui/MotionRoot";
import { MotionEffects } from "@/components/motion/MotionEffects";
import { ThemeSwitch } from "@/components/theme/ThemeSwitch";
import { SiteV2 } from "@/components/v2/SiteV2";

/**
 * The chosen design. Variant 01 and the intro screen that compared the two are
 * kept in app/_archive: the underscore keeps that folder out of routing, so to
 * bring either back, move its folder up into app.
 */
export default function Home() {
  return (
    <DesktopOnly preview="/images/preview-variant-2.jpg">
      <MotionRoot />
      <MotionEffects />
      <SiteV2 />
      <ThemeSwitch />
    </DesktopOnly>
  );
}
