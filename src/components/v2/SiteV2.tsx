import { SectionVariants } from "@/components/shared/variants/SectionVariants";
import { CursorLab } from "@/components/shared/variants/CursorLab";
import { FinalCtaSplit } from "@/components/v2/sections/FinalCtaSplit";
import { Navbar } from "@/components/v2/nav/Navbar";
import { Experience } from "@/components/v2/experience/Experience";
import { OrderFlow } from "@/components/v2/sections/OrderFlow";
import { Ecosystem } from "@/components/v2/sections/Ecosystem";
import { Products } from "@/components/shared/Products";
import { Loyalty } from "@/components/v2/sections/Loyalty";
import { Management } from "@/components/v2/sections/Management";
import { RoleScreens } from "@/components/v2/sections/RoleScreens";
import { FoodSafety } from "@/components/shared/FoodSafety";
import { Standard } from "@/components/v2/sections/Standard";
import { Partners } from "@/components/v2/sections/Partners";
import { Pricing } from "@/components/v2/sections/Pricing";
import { SHOW_PRICING } from "@/lib/site";
import { Faq } from "@/components/shared/Faq";
import { FinalCta } from "@/components/v2/sections/FinalCta";
import { Footer } from "@/components/v2/sections/Footer";

/** Variant 02. Its components live in components/v2; Products, FoodSafety and Faq are shared with Variant 01. */
export function SiteV2() {
  return (
    <>
      <Navbar />
      <main>
        <Experience />
        <OrderFlow />
        <Ecosystem />
        <Products label={false} overlay />
        <Loyalty />
        <Management />
        <RoleScreens />
        <FoodSafety label={false} />
        <Standard />
        <Partners />
        {SHOW_PRICING && <Pricing />}
        <Faq label={false} />
        {/* two layouts to compare, picked with the A / B switch in the section's corner */}
        <SectionVariants id="enquiry" variants={[{ c: FinalCtaSplit }, { c: FinalCta }]} />
      </main>
      <Footer />
      {/* preview only: two custom cursors to compare */}
      <CursorLab />
    </>
  );
}
