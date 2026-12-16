import { Navbar } from "@/components/v2/nav/Navbar";
import { Experience } from "@/components/v2/experience/Experience";
import { OrderFlow } from "@/components/v2/sections/OrderFlow";
import { Ecosystem } from "@/components/v2/sections/Ecosystem";
import { Products } from "@/components/shared/Products";
import { Loyalty } from "@/components/v2/sections/Loyalty";
import { Management } from "@/components/v2/sections/Management";
import { FoodSafety } from "@/components/shared/FoodSafety";
import { Standard } from "@/components/v2/sections/Standard";
import { BusinessTypes } from "@/components/v2/sections/BusinessTypes";
import { Partners } from "@/components/v2/sections/Partners";
import { Pricing } from "@/components/v2/sections/Pricing";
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
        <Products label={false} />
        <Loyalty />
        <Management />
        <FoodSafety label={false} />
        <Standard />
        <BusinessTypes />
        <Partners />
        <Pricing />
        <Faq label={false} firstOpen />
        <FinalCta />
      </main>
      <Footer />
    </>
  );
}
