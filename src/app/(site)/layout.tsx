import { SmoothScroll } from "@/components/motion/SmoothScroll";
import { MotionRoot } from "@/components/ui/MotionRoot";
import { Navbar } from "@/components/v2/nav/Navbar";
import { CursorLab } from "@/components/shared/variants/CursorLab";
import { Footer } from "@/components/v2/sections/Footer";

/**
 * Every inner page (services, products, hardware, partners, how-to, contact) shares
 * the landing page's navbar, footer and colour variant. The layout stays mounted
 * while moving between them, so the variant and the open menu state carry over.
 */
export default function SiteLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <>
      <MotionRoot />
      <SmoothScroll />
      <Navbar />
      <main className="flex-1">{children}</main>
      <Footer />
      {/* preview only: two custom cursors to compare */}
      <CursorLab />
    </>
  );
}
